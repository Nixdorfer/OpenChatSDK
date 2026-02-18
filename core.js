var AC = window.AC = {}
AC.VERSION = "1.1.0"
AC.BUILD_TIME = "2026-02-18 22:39:10"
AC.BUILD_HASH = "af168420"

var Config = AC.Config = {}

Config.parse = function(raw) {
  var result = { kag: true, takeover: true, view: "", data: "" }
  if (!raw) return result

  var str = raw
  if (str.charAt(0) === "[" && str.charAt(str.length - 1) === "]") {
    str = str.slice(1, -1)
  }

  var parts = str.split(",")
  var flags = {}
  var cfgB64 = ""

  for (var i = 0; i < parts.length; i++) {
    var pt = parts[i].trim()
    if (!pt) continue
    var m = pt.match(/^([^:]+):(.+)$/)
    if (m) {
      cfgB64 = m[2]
    } else {
      flags[pt.toUpperCase()] = true
    }
  }

  if (flags.NOKAG) result.kag = false
  if (flags.NOTAKEOVER) result.takeover = false

  if (cfgB64) {
    try {
      var json = JSON.parse(atob(cfgB64))
      if (json.view !== undefined) result.view = json.view
      if (json.data !== undefined) result.data = json.data
      if (json.kag !== undefined) result.kag = !!json.kag
      if (json.takeover !== undefined) result.takeover = !!json.takeover
    } catch (e) {}
  }

  if (!result.view) result.takeover = false

  return result
}

;
var Retry = AC.Retry = {}

Retry.run = function(fn, label) {
  function attempt() {
    return fn().catch(function(err) {
      console.error("[AC] " + (label || "op") + " failed:", err)
      return new Promise(function(resolve) {
        AC.UI.showRetry(label || "operation", function() {
          resolve(attempt())
        })
      })
    })
  }
  return attempt()
}

;
var MSG = {
  FETCH_PROXY: "fetch-proxy",
  STREAM_START: "stream-start",
  STREAM_MSG: "stream-msg",
  STREAM_DONE: "stream-done",
  STREAM_ERR: "stream-err",
  STORAGE_GET: "s-get",
  STORAGE_SET: "s-set",
  STORAGE_REMOVE: "s-rm",
  STORAGE_CLEAR: "s-clr",
  STORAGE_KEY: "s-key",
  STORAGE_LENGTH: "s-len",
  SESSION_GET: "ss-get",
  SESSION_SET: "ss-set",
  SESSION_REMOVE: "ss-rm",
  SESSION_CLEAR: "ss-clr",
  SESSION_KEY: "ss-key",
  SESSION_LENGTH: "ss-len",
  IDB_OPEN: "idb-open",
  IDB_GET: "idb-get",
  IDB_PUT: "idb-put",
  IDB_REMOVE: "idb-rm",
  IDB_GETALL: "idb-all",
  IDB_CLEAR: "idb-clr",
  IDB_COUNT: "idb-cnt",
  IDB_KEYS: "idb-keys",
  KAG_BUILD: "kag-build",
  KAG_REPLY: "kag-reply",
  KAG_MERGE: "kag-merge",
  KAG_GET: "kag-get",
  KAG_SAVE: "kag-save",
  KAG_DELETE: "kag-del",
  KAG_CHANGE: "kag-chg",
  PROMPT_ADD: "p-add",
  PROMPT_CLEAR: "p-clr",
  PROMPT_LIST: "p-list",
  MODEL_FETCH: "m-fetch",
  MODEL_DATA: "m-data",
  MODEL_PROGRESS: "m-prog",
  MODEL_ERROR: "m-err",
  RESPONSE: "res",
  READY: "ready"
}

var Bridge = AC.Bridge = {}
var _iframe = null
var _handlers = {}
var _reqId = 0
var _pending = {}
var _onceHandlers = {}

Bridge.onProgress = null

Bridge.init = function(iframeEl) {
  _iframe = iframeEl
  window.addEventListener("message", _onMessage)
}

Bridge.destroy = function() {
  _iframe = null
  _handlers = {}
  _pending = {}
  _onceHandlers = {}
  window.removeEventListener("message", _onMessage)
}

Bridge.handle = function(type, handler) {
  _handlers[type] = handler
}

Bridge.once = function(type, handler) {
  if (!_onceHandlers[type]) _onceHandlers[type] = []
  _onceHandlers[type].push(handler)
}

Bridge.request = function(type, payload) {
  var id = ++_reqId
  return new Promise(function(resolve, reject) {
    _pending[id] = { resolve: resolve, reject: reject }
    Bridge.sendToIframe(type, Object.assign({ id: id }, payload || {}))
  })
}

Bridge.respond = function(source, id, result, error) {
  var msg = { type: MSG.RESPONSE, id: id }
  if (error) msg.error = error
  else msg.result = result
  source.postMessage(msg, "*")
}

Bridge.sendToIframe = function(type, payload) {
  if (!_iframe || !_iframe.contentWindow) return
  _iframe.contentWindow.postMessage(
    Object.assign({ type: type }, payload || {}), "*"
  )
}

function _onMessage(event) {
  if (!_iframe || event.source !== _iframe.contentWindow) return
  var data = event.data
  if (!data || !data.type) return

  if (data.type === MSG.MODEL_DATA || data.type === MSG.MODEL_ERROR) {
    var p = _pending[data.id]
    if (p) {
      delete _pending[data.id]
      if (data.type === MSG.MODEL_ERROR) p.reject(new Error(data.error))
      else p.resolve(data)
    }
    return
  }

  if (data.type === MSG.MODEL_PROGRESS) {
    if (Bridge.onProgress) Bridge.onProgress(data)
    return
  }

  var onceQueue = _onceHandlers[data.type]
  if (onceQueue && onceQueue.length) {
    onceQueue.shift()(data)
    return
  }

  if (data.type === MSG.READY) {
    if (_handlers[MSG.READY]) _handlers[MSG.READY]()
    return
  }

  var handler = _handlers[data.type]
  if (handler) {
    var result = handler(data)
    if (result && typeof result.then === "function") {
      result.then(function(res) {
        Bridge.respond(event.source, data.id, res)
      }).catch(function(err) {
        Bridge.respond(event.source, data.id, null, err.message || String(err))
      })
    } else {
      Bridge.respond(event.source, data.id, result)
    }
    return
  }
}

;
var FETCH_WHITELIST = [
  "/api/role/query",
  "/api/conversation/list",
  "/api/conversation/create",
  "/api/conversation/delete",
  "/api/message/history/page",
  "/api/message/edit",
  "/api/message/delete",
  "/api/chat/completions",
  "/api/chat2/completions"
]

function isFetchAllowed(url) {
  try {
    var u = new URL(url, location.origin)
    if (u.origin !== location.origin) return false
    for (var i = 0; i < FETCH_WHITELIST.length; i++) {
      if (u.pathname === FETCH_WHITELIST[i]) return true
    }
    return false
  } catch (e) {
    return false
  }
}

Bridge.handle(MSG.FETCH_PROXY, function(data) {
  if (!isFetchAllowed(data.url)) {
    return Promise.reject(new Error("blocked"))
  }

  var opts = {
    method: data.method || "POST",
    credentials: "include",
    headers: data.headers || {}
  }
  if (data.body) opts.body = data.body

  return fetch(data.url, opts).then(function(r) {
    return r.text().then(function(body) {
      var hdrs = {}
      r.headers.forEach(function(v, k) { hdrs[k] = v })
      return { status: r.status, statusText: r.statusText, headers: hdrs, body: body }
    })
  })
})

;
var STREAM_WHITELIST = [
  "/api/chat/completions/stream",
  "/api/chat2/completions/stream"
]

function isStreamAllowed(url) {
  try {
    var u = new URL(url, location.origin)
    if (u.origin !== location.origin) return false
    for (var i = 0; i < STREAM_WHITELIST.length; i++) {
      if (u.pathname === STREAM_WHITELIST[i]) return true
    }
    return false
  } catch (e) {
    return false
  }
}

Bridge.handle(MSG.STREAM_START, function(data) {
  if (!isStreamAllowed(data.url)) {
    return Promise.reject(new Error("blocked"))
  }

  var streamId = data.id

  var opts = {
    method: data.method || "POST",
    credentials: "include",
    headers: data.headers || {}
  }
  if (data.body) opts.body = data.body

  fetch(data.url, opts).then(function(r) {
    if (!r.ok) {
      Bridge.sendToIframe(MSG.STREAM_ERR, { id: streamId, error: "status " + r.status })
      return
    }
    var reader = r.body.getReader()
    var decoder = new TextDecoder()
    var buf = ""
    var full = ""

    function pump() {
      return reader.read().then(function(chunk) {
        if (chunk.done) {
          Bridge.sendToIframe(MSG.STREAM_DONE, { id: streamId, content: full })
          return
        }

        buf += decoder.decode(chunk.value, { stream: true })
        var lines = buf.split("\n")
        buf = lines.pop()

        for (var i = 0; i < lines.length; i++) {
          var line = lines[i].trim()
          if (!line) continue
          if (line === "data: [DONE]") continue

          if (line.startsWith("data: ")) {
            var payload = line.slice(6)
            try {
              var obj = JSON.parse(payload)
              var delta = ""
              if (obj.choices && obj.choices[0]) {
                var c = obj.choices[0]
                if (c.delta && c.delta.content) delta = c.delta.content
                else if (c.text) delta = c.text
              }
              if (delta) {
                full += delta
                Bridge.sendToIframe(MSG.STREAM_MSG, { id: streamId, content: delta })
              }
            } catch (e) {}
          }
        }

        return pump()
      })
    }

    pump().catch(function(err) {
      Bridge.sendToIframe(MSG.STREAM_ERR, { id: streamId, error: err.message })
    })
  }).catch(function(err) {
    Bridge.sendToIframe(MSG.STREAM_ERR, { id: streamId, error: err.message })
  })

  return { started: true }
})

;
var STORAGE_PFX = "ac_"
var _idbConns = {}

function pfxKey(k) { return STORAGE_PFX + k }

function clearPrefixed(storage) {
  var toRemove = []
  for (var i = 0; i < storage.length; i++) {
    var k = storage.key(i)
    if (k && k.startsWith(STORAGE_PFX)) toRemove.push(k)
  }
  toRemove.forEach(function(k) { storage.removeItem(k) })
}

function getPrefixedKey(storage, index) {
  var count = 0
  for (var i = 0; i < storage.length; i++) {
    var k = storage.key(i)
    if (k && k.startsWith(STORAGE_PFX)) {
      if (count === index) return k.slice(STORAGE_PFX.length)
      count++
    }
  }
  return null
}

function getPrefixedLength(storage) {
  var count = 0
  for (var i = 0; i < storage.length; i++) {
    if (storage.key(i).startsWith(STORAGE_PFX)) count++
  }
  return count
}

Bridge.handle(MSG.STORAGE_GET, function(d) { return localStorage.getItem(pfxKey(d.key)) })
Bridge.handle(MSG.STORAGE_SET, function(d) { localStorage.setItem(pfxKey(d.key), d.value); return true })
Bridge.handle(MSG.STORAGE_REMOVE, function(d) { localStorage.removeItem(pfxKey(d.key)); return true })
Bridge.handle(MSG.STORAGE_CLEAR, function() { clearPrefixed(localStorage); return true })
Bridge.handle(MSG.STORAGE_KEY, function(d) { return getPrefixedKey(localStorage, d.index) })
Bridge.handle(MSG.STORAGE_LENGTH, function() { return getPrefixedLength(localStorage) })

Bridge.handle(MSG.SESSION_GET, function(d) { return sessionStorage.getItem(pfxKey(d.key)) })
Bridge.handle(MSG.SESSION_SET, function(d) { sessionStorage.setItem(pfxKey(d.key), d.value); return true })
Bridge.handle(MSG.SESSION_REMOVE, function(d) { sessionStorage.removeItem(pfxKey(d.key)); return true })
Bridge.handle(MSG.SESSION_CLEAR, function() { clearPrefixed(sessionStorage); return true })
Bridge.handle(MSG.SESSION_KEY, function(d) { return getPrefixedKey(sessionStorage, d.index) })
Bridge.handle(MSG.SESSION_LENGTH, function() { return getPrefixedLength(sessionStorage) })

function openIDB(name) {
  if (_idbConns[name]) return Promise.resolve(_idbConns[name])
  return new Promise(function(resolve, reject) {
    var req = indexedDB.open(pfxKey(name), 1)
    req.onupgradeneeded = function() {
      var db = req.result
      if (!db.objectStoreNames.contains("data")) db.createObjectStore("data")
    }
    req.onsuccess = function() { _idbConns[name] = req.result; resolve(req.result) }
    req.onerror = function() { reject(req.error) }
  })
}

function idbTx(dbName, storeName, mode, fn) {
  var store = storeName || "data"
  return openIDB(dbName).then(function(db) {
    if (!db.objectStoreNames.contains(store)) {
      db.close()
      delete _idbConns[dbName]
      return new Promise(function(resolve, reject) {
        var req = indexedDB.open(pfxKey(dbName), db.version + 1)
        req.onupgradeneeded = function() {
          req.result.createObjectStore(store)
        }
        req.onsuccess = function() {
          _idbConns[dbName] = req.result
          resolve(fn(req.result.transaction(store, mode).objectStore(store)))
        }
        req.onerror = function() { reject(req.error) }
      })
    }
    return fn(db.transaction(store, mode).objectStore(store))
  })
}

function idbReq(store, method, args) {
  return new Promise(function(resolve, reject) {
    var req = store[method].apply(store, args || [])
    req.onsuccess = function() { resolve(req.result) }
    req.onerror = function() { reject(req.error) }
  })
}

Bridge.handle(MSG.IDB_OPEN, function(d) { return openIDB(d.db).then(function() { return true }) })

Bridge.handle(MSG.IDB_GET, function(d) {
  return idbTx(d.db, d.store, "readonly", function(s) { return idbReq(s, "get", [d.key]) })
})

Bridge.handle(MSG.IDB_PUT, function(d) {
  return idbTx(d.db, d.store, "readwrite", function(s) { return idbReq(s, "put", [d.value, d.key]) })
})

Bridge.handle(MSG.IDB_REMOVE, function(d) {
  return idbTx(d.db, d.store, "readwrite", function(s) { return idbReq(s, "delete", [d.key]) })
})

Bridge.handle(MSG.IDB_GETALL, function(d) {
  return idbTx(d.db, d.store, "readonly", function(s) { return idbReq(s, "getAll") })
})

Bridge.handle(MSG.IDB_CLEAR, function(d) {
  return idbTx(d.db, d.store, "readwrite", function(s) { return idbReq(s, "clear") })
})

Bridge.handle(MSG.IDB_COUNT, function(d) {
  return idbTx(d.db, d.store, "readonly", function(s) { return idbReq(s, "count") })
})

Bridge.handle(MSG.IDB_KEYS, function(d) {
  return idbTx(d.db, d.store, "readonly", function(s) { return idbReq(s, "getAllKeys") })
})

;
var Hijack = AC.Hijack = {}

Hijack.generate = function(origin) {
  return "(function(){\n" +
  "var MSG=" + JSON.stringify(MSG) + ";\n" +
  "var ORIGIN='" + origin.replace(/'/g, "\\'") + "';\n" +
  "var _parent=window.parent;\n" +
  "var _pending=new Map();\n" +
  "var _rid=0;\n" +
  "\n" +
  "function send(type,data){\n" +
  "  return new Promise(function(ok,fail){\n" +
  "    var id=++_rid;\n" +
  "    var msg=Object.assign({type:type,id:id},data||{});\n" +
  "    _pending.set(id,{resolve:ok,reject:fail});\n" +
  "    _parent.postMessage(msg,'*');\n" +
  "  });\n" +
  "}\n" +
  "\n" +
  "window.addEventListener('message',function(e){\n" +
  "  var d=e.data;\n" +
  "  if(!d||d.type!==MSG.RESPONSE)return;\n" +
  "  var p=_pending.get(d.id);\n" +
  "  if(!p)return;\n" +
  "  _pending.delete(d.id);\n" +
  "  if(d.error)p.reject(new Error(d.error));\n" +
  "  else p.resolve(d.result);\n" +
  "});\n" +
  "\n" +
  _genStorageProxy() +
  _genIDBProxy() +
  _genFetchProxy() +
  _genXHRProxy() +
  _genCookieBlock() +
  _genModelFetchHandler() +
  _genBridgeClient() +
  "\n" +
  "window.__AC_READY__=true;\n" +
  "_parent.postMessage({type:MSG.READY},'*');\n" +
  "})();\n"
}

function _genStorageProxy() {
  return "" +
  "function mkStorage(g,s,r,c,k){\n" +
  "  return{\n" +
  "    getItem:function(key){return send(g,{key:key})},\n" +
  "    setItem:function(key,val){return send(s,{key:key,value:String(val)})},\n" +
  "    removeItem:function(key){return send(r,{key:key})},\n" +
  "    clear:function(){return send(c)},\n" +
  "    key:function(i){return send(k,{index:i})}\n" +
  "  };\n" +
  "}\n" +
  "try{Object.defineProperty(window,'localStorage',{value:mkStorage(MSG.STORAGE_GET,MSG.STORAGE_SET,MSG.STORAGE_REMOVE,MSG.STORAGE_CLEAR,MSG.STORAGE_KEY),writable:false,configurable:false})}catch(e){}\n" +
  "try{Object.defineProperty(window,'sessionStorage',{value:mkStorage(MSG.SESSION_GET,MSG.SESSION_SET,MSG.SESSION_REMOVE,MSG.SESSION_CLEAR,MSG.SESSION_KEY),writable:false,configurable:false})}catch(e){}\n"
}

function _genIDBProxy() {
  return "" +
  "function mkStore(db,store){\n" +
  "  return{\n" +
  "    get:function(k){return send(MSG.IDB_GET,{db:db,store:store,key:k})},\n" +
  "    put:function(v,k){return send(MSG.IDB_PUT,{db:db,store:store,key:k,value:v})},\n" +
  "    add:function(v,k){return send(MSG.IDB_PUT,{db:db,store:store,key:k,value:v})},\n" +
  "    delete:function(k){return send(MSG.IDB_REMOVE,{db:db,store:store,key:k})},\n" +
  "    getAll:function(){return send(MSG.IDB_GETALL,{db:db,store:store})},\n" +
  "    clear:function(){return send(MSG.IDB_CLEAR,{db:db,store:store})},\n" +
  "    count:function(){return send(MSG.IDB_COUNT,{db:db,store:store})},\n" +
  "    getAllKeys:function(){return send(MSG.IDB_KEYS,{db:db,store:store})}\n" +
  "  };\n" +
  "}\n" +
  "var ProxyIDB={\n" +
  "  open:function(name){\n" +
  "    var db={name:name,transaction:function(s){var ns=Array.isArray(s)?s:[s];return{objectStore:function(n){return mkStore(name,n||ns[0])}};},close:function(){}};\n" +
  "    var p=Promise.resolve(db);p.result=db;return p;\n" +
  "  },\n" +
  "  deleteDatabase:function(){return Promise.resolve()}\n" +
  "};\n" +
  "try{Object.defineProperty(window,'indexedDB',{value:ProxyIDB,writable:false,configurable:false})}catch(e){}\n"
}

function _genFetchProxy() {
  return "" +
  "var _fetch=window.fetch;\n" +
  "var pFetch=function(input,init){\n" +
  "  var url=typeof input==='string'?input:input.url;\n" +
  "  try{\n" +
  "    var u=new URL(url,location.href);\n" +
  "    if(u.origin===ORIGIN){\n" +
  "      var o=init||{};\n" +
  "      return send(MSG.FETCH_PROXY,{url:u.href,method:o.method||'GET',headers:o.headers||{},body:o.body}).then(function(r){\n" +
  "        return new Response(r.body,{status:r.status,statusText:r.statusText,headers:r.headers});\n" +
  "      });\n" +
  "    }\n" +
  "  }catch(e){}\n" +
  "  return _fetch.call(window,input,init);\n" +
  "};\n" +
  "try{Object.defineProperty(window,'fetch',{value:pFetch,writable:false,configurable:false})}catch(e){}\n"
}

function _genXHRProxy() {
  return "" +
  "var _XHR=window.XMLHttpRequest;\n" +
  "function PXHR(){\n" +
  "  var xhr=new _XHR(),pm=false,ru='',rm='GET',rh={},self=this;\n" +
  "  this._xhr=xhr;this.readyState=0;this.status=0;this.statusText='';this.responseText='';this.response='';this.responseType='';\n" +
  "  this.onreadystatechange=null;this.onload=null;this.onerror=null;\n" +
  "  this.open=function(m,u){rm=m;ru=u;try{pm=new URL(u,location.href).origin===ORIGIN}catch(e){pm=false};if(!pm)xhr.open(m,u,true)};\n" +
  "  this.setRequestHeader=function(n,v){rh[n]=v;if(!pm)xhr.setRequestHeader(n,v)};\n" +
  "  this.send=function(body){\n" +
  "    if(pm){\n" +
  "      send(MSG.FETCH_PROXY,{url:new URL(ru,location.href).href,method:rm,headers:rh,body:body}).then(function(r){\n" +
  "        self.readyState=4;self.status=r.status;self.statusText=r.statusText;self.responseText=r.body;self.response=r.body;\n" +
  "        if(self.onreadystatechange)self.onreadystatechange();if(self.onload)self.onload();\n" +
  "      }).catch(function(){self.readyState=4;self.status=0;if(self.onerror)self.onerror()});\n" +
  "    }else{\n" +
  "      xhr.onreadystatechange=function(){self.readyState=xhr.readyState;self.status=xhr.status;self.statusText=xhr.statusText;self.responseText=xhr.responseText;self.response=xhr.response;if(self.onreadystatechange)self.onreadystatechange()};\n" +
  "      xhr.onload=function(){if(self.onload)self.onload()};xhr.onerror=function(){if(self.onerror)self.onerror()};xhr.send(body);\n" +
  "    }\n" +
  "  };\n" +
  "  this.abort=function(){if(!pm)xhr.abort()};this.getResponseHeader=function(n){return pm?null:xhr.getResponseHeader(n)};this.getAllResponseHeaders=function(){return pm?'':xhr.getAllResponseHeaders()};\n" +
  "}\n" +
  "try{Object.defineProperty(window,'XMLHttpRequest',{value:PXHR,writable:false,configurable:false})}catch(e){}\n"
}

function _genCookieBlock() {
  return "try{Object.defineProperty(document,'cookie',{get:function(){return''},set:function(){},configurable:false})}catch(e){}\n"
}

function _genModelFetchHandler() {
  return "" +
  "window.addEventListener('message',function(e){\n" +
  "  var d=e.data;\n" +
  "  if(!d||d.type!==MSG.MODEL_FETCH)return;\n" +
  "  var id=d.id,url=d.url;\n" +
  "  _fetch.call(window,url).then(function(r){\n" +
  "    if(!r.ok)throw new Error('fetch '+r.status);\n" +
  "    var total=parseInt(r.headers.get('content-length')||'0',10);\n" +
  "    var reader=r.body.getReader();\n" +
  "    var parts=[];var loaded=0;\n" +
  "    function pump(){\n" +
  "      return reader.read().then(function(c){\n" +
  "        if(c.done){\n" +
  "          var buf=new Uint8Array(loaded);\n" +
  "          var off=0;\n" +
  "          for(var i=0;i<parts.length;i++){buf.set(parts[i],off);off+=parts[i].byteLength;}\n" +
  "          _parent.postMessage({type:MSG.MODEL_DATA,id:id,buffer:buf.buffer},'*',[buf.buffer]);\n" +
  "          return;\n" +
  "        }\n" +
  "        parts.push(c.value);loaded+=c.value.byteLength;\n" +
  "        _parent.postMessage({type:MSG.MODEL_PROGRESS,id:id,loaded:loaded,total:total},'*');\n" +
  "        return pump();\n" +
  "      });\n" +
  "    }\n" +
  "    return pump();\n" +
  "  }).catch(function(err){\n" +
  "    _parent.postMessage({type:MSG.MODEL_ERROR,id:id,error:err.message||String(err)},'*');\n" +
  "  });\n" +
  "});\n"
}

function _genBridgeClient() {
  return "" +
  "window.AC_Bridge={\n" +
  "  fetch:function(url,opts){return send(MSG.FETCH_PROXY,Object.assign({url:url},opts||{})).then(function(r){return new Response(r.body,{status:r.status,headers:r.headers})})},\n" +
  "  stream:function(url,opts){\n" +
  "    var id=++_rid;\n" +
  "    var cbs={onmsg:null,ondone:null,onerr:null};\n" +
  "    window.addEventListener('message',function h(e){\n" +
  "      var d=e.data;if(!d||d.id!==id)return;\n" +
  "      if(d.type===MSG.STREAM_MSG&&cbs.onmsg)cbs.onmsg(d.content);\n" +
  "      if(d.type===MSG.STREAM_DONE){if(cbs.ondone)cbs.ondone(d.content);window.removeEventListener('message',h)}\n" +
  "      if(d.type===MSG.STREAM_ERR){if(cbs.onerr)cbs.onerr(d.error);window.removeEventListener('message',h)}\n" +
  "    });\n" +
  "    _parent.postMessage(Object.assign({type:MSG.STREAM_START,id:id,url:url},opts||{}),'*');\n" +
  "    return cbs;\n" +
  "  },\n" +
  "  kag:{\n" +
  "    buildContext:function(msg){return send(MSG.KAG_BUILD,{message:msg})},\n" +
  "    processReply:function(reply){return send(MSG.KAG_REPLY,{reply:reply})},\n" +
  "    merge:function(data){return send(MSG.KAG_MERGE,{data:data})},\n" +
  "    get:function(query){return send(MSG.KAG_GET,{query:query})},\n" +
  "    save:function(){return send(MSG.KAG_SAVE)},\n" +
  "    delete:function(target){return send(MSG.KAG_DELETE,{target:target})},\n" +
  "    change:function(data){return send(MSG.KAG_CHANGE,{data:data})}\n" +
  "  },\n" +
  "  prompt:{\n" +
  "    add:function(text){return send(MSG.PROMPT_ADD,{text:text})},\n" +
  "    clear:function(){return send(MSG.PROMPT_CLEAR)},\n" +
  "    list:function(){return send(MSG.PROMPT_LIST)}\n" +
  "  }\n" +
  "};\n"
}

;
var Prompt = AC.Prompt = {}
var _prompts = []

Prompt.add = function(text) {
  if (text) _prompts.push(text)
}

Prompt.clear = function() {
  _prompts = []
}

Prompt.list = function() {
  return _prompts.slice()
}

Prompt.consume = function() {
  var items = _prompts.slice()
  _prompts = []
  return items
}

Bridge.handle(MSG.PROMPT_ADD, function(d) { Prompt.add(d.text); return true })
Bridge.handle(MSG.PROMPT_CLEAR, function() { Prompt.clear(); return true })
Bridge.handle(MSG.PROMPT_LIST, function() { return Prompt.list() })

;
var ModelFetch = AC.ModelFetch = {}
var _MDB_NAME = "ac-models"
var _MDB_STORE = "blobs"
var _mdbConn = null

function _openModelDB() {
  if (_mdbConn) return Promise.resolve(_mdbConn)
  return new Promise(function(resolve, reject) {
    var req = indexedDB.open(_MDB_NAME, 1)
    req.onupgradeneeded = function() {
      if (!req.result.objectStoreNames.contains(_MDB_STORE))
        req.result.createObjectStore(_MDB_STORE)
    }
    req.onsuccess = function() { _mdbConn = req.result; resolve(req.result) }
    req.onerror = function() { reject(req.error) }
  })
}

function _mdbGet(key) {
  return _openModelDB().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(_MDB_STORE, "readonly")
      var req = tx.objectStore(_MDB_STORE).get(key)
      req.onsuccess = function() { resolve(req.result || null) }
      req.onerror = function() { reject(req.error) }
    })
  })
}

function _mdbPut(key, value) {
  return _openModelDB().then(function(db) {
    return new Promise(function(resolve, reject) {
      var tx = db.transaction(_MDB_STORE, "readwrite")
      var req = tx.objectStore(_MDB_STORE).put(value, key)
      req.onsuccess = function() { resolve() }
      req.onerror = function() { reject(req.error) }
    })
  })
}

ModelFetch.download = function(url, onProgress) {
  return _mdbGet(url).then(function(cached) {
    if (cached) return cached
    var prevCb = Bridge.onProgress
    if (onProgress) Bridge.onProgress = onProgress
    return Bridge.request(MSG.MODEL_FETCH, { url: url }).then(function(data) {
      Bridge.onProgress = prevCb
      var buf = data.buffer
      return _mdbPut(url, buf).then(function() { return buf })
    }).catch(function(err) {
      Bridge.onProgress = prevCb
      throw err
    })
  })
}

ModelFetch.downloadAll = function(models, onProgress) {
  var results = {}
  var chain = Promise.resolve()

  for (var i = 0; i < models.length; i++) {
    (function(model) {
      chain = chain.then(function() {
        return ModelFetch.download(model.url, onProgress).then(function(buf) {
          results[model.name] = buf
        })
      })
    })(models[i])
  }

  return chain.then(function() { return results })
}

;
var Registration = AC.Registration = {}

var BRIDGE_XPATH = "/html/body/div[1]/uni-app/uni-page/uni-page-wrapper/uni-page-body/uni-view[3]/uni-view[2]/uni-scroll-view/div/div/div/uni-view/uni-view[2]/uni-view/uni-view[2]/uni-view[1]/uni-view"
var BRIDGE_RE = /\[\[\[BRIDGE:([\s\S]*?)\]\]\]/
var _observer = null
var _handlers = {}

Registration.register = function(name, handler) {
  _handlers[name] = handler
}

Registration.start = function() {
  if (_observer) return

  _observer = new MutationObserver(function(mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var m = mutations[i]
      if (m.type === "childList") {
        for (var j = 0; j < m.addedNodes.length; j++) {
          scanNode(m.addedNodes[j])
        }
      }
      if (m.type === "characterData") {
        scanNode(m.target)
      }
    }
  })

  _observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  })
}

Registration.stop = function() {
  if (_observer) {
    _observer.disconnect()
    _observer = null
  }
}

function scanNode(node) {
  if (!node) return
  var text = node.textContent || ""
  var match = BRIDGE_RE.exec(text)
  if (!match) return

  var raw = match[1]
  if (node.nodeType === 3) {
    node.textContent = text.replace(match[0], "")
  } else if (node.innerHTML) {
    node.innerHTML = node.innerHTML.replace(match[0], "")
  }

  var params = parseParams(raw)
  dispatch(params)
}

function parseParams(raw) {
  var result = {}
  var parts = raw.split("&")
  for (var i = 0; i < parts.length; i++) {
    var kv = parts[i].split("=")
    if (kv.length >= 2) {
      result[decodeURIComponent(kv[0])] = decodeURIComponent(kv.slice(1).join("="))
    }
  }
  return result
}

function dispatch(params) {
  var keys = Object.keys(params)
  for (var i = 0; i < keys.length; i++) {
    var handler = _handlers[keys[i]]
    if (handler) {
      handler(params)
      return
    }
  }

  if (_iframe) {
    Bridge.sendToIframe("bridge-dispatch", params)
  }
}

;
var PngDecode = AC.PngDecode = {}

var PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10]
var FILL_BYTE = [0x16, 0x6d, 0x3b]

var _crcTable = null
function crcTable() {
  if (_crcTable) return _crcTable
  _crcTable = new Uint32Array(256)
  for (var n = 0; n < 256; n++) {
    var c = n
    for (var k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
    }
    _crcTable[n] = c
  }
  return _crcTable
}

function crc32(data, start, len) {
  var tbl = crcTable()
  var c = 0xFFFFFFFF
  for (var i = start; i < start + len; i++) {
    c = tbl[(c ^ data[i]) & 0xFF] ^ (c >>> 8)
  }
  return (c ^ 0xFFFFFFFF) >>> 0
}

function readU32(buf, off) {
  return ((buf[off] << 24) | (buf[off + 1] << 16) | (buf[off + 2] << 8) | buf[off + 3]) >>> 0
}

function parseChunks(buf) {
  for (var i = 0; i < 8; i++) {
    if (buf[i] !== PNG_SIG[i]) throw new Error("invalid PNG signature")
  }

  var chunks = []
  var pos = 8
  while (pos < buf.length) {
    var len = readU32(buf, pos)
    var typeStart = pos + 4
    var type = String.fromCharCode(buf[typeStart], buf[typeStart + 1], buf[typeStart + 2], buf[typeStart + 3])
    var dataStart = pos + 8
    var crcStored = readU32(buf, dataStart + len)
    var crcComputed = crc32(buf, typeStart, 4 + len)

    if (crcStored !== crcComputed) {
      throw new Error("CRC mismatch in " + type + " chunk")
    }

    chunks.push({ type: type, data: buf.slice(dataStart, dataStart + len) })
    pos = dataStart + len + 4

    if (type === "IEND") break
  }

  return chunks
}

function inflate(compressed) {
  if (typeof DecompressionStream !== "undefined") {
    var ds = new DecompressionStream("deflate")
    var writer = ds.writable.getWriter()
    var reader = ds.readable.getReader()
    writer.write(compressed)
    writer.close()

    var parts = []
    function pump() {
      return reader.read().then(function(r) {
        if (r.done) {
          var total = 0
          parts.forEach(function(p) { total += p.length })
          var out = new Uint8Array(total)
          var off = 0
          parts.forEach(function(p) { out.set(p, off); off += p.length })
          return out
        }
        parts.push(new Uint8Array(r.value))
        return pump()
      })
    }
    return pump()
  }

  return Promise.reject(new Error("DecompressionStream not available"))
}

function unfilter(raw, width, height) {
  var bpp = 3
  var stride = width * bpp
  var pixels = new Uint8Array(height * stride)

  for (var y = 0; y < height; y++) {
    var filterByte = raw[y * (stride + 1)]
    var srcOff = y * (stride + 1) + 1
    var dstOff = y * stride

    for (var x = 0; x < stride; x++) {
      var cur = raw[srcOff + x]
      var a = x >= bpp ? pixels[dstOff + x - bpp] : 0
      var b = y > 0 ? pixels[dstOff - stride + x] : 0
      var c = (x >= bpp && y > 0) ? pixels[dstOff - stride + x - bpp] : 0

      switch (filterByte) {
        case 0: pixels[dstOff + x] = cur; break
        case 1: pixels[dstOff + x] = (cur + a) & 0xFF; break
        case 2: pixels[dstOff + x] = (cur + b) & 0xFF; break
        case 3: pixels[dstOff + x] = (cur + ((a + b) >> 1)) & 0xFF; break
        case 4: pixels[dstOff + x] = (cur + paeth(a, b, c)) & 0xFF; break
      }
    }
  }

  return pixels
}

function paeth(a, b, c) {
  var p = a + b - c
  var pa = Math.abs(p - a)
  var pb = Math.abs(p - b)
  var pc = Math.abs(p - c)
  if (pa <= pb && pa <= pc) return a
  if (pb <= pc) return b
  return c
}

PngDecode.decode = function(buf) {
  var bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  var chunks = parseChunks(bytes)

  var ihdr = null
  var idatParts = []
  for (var i = 0; i < chunks.length; i++) {
    if (chunks[i].type === "IHDR") ihdr = chunks[i].data
    if (chunks[i].type === "IDAT") idatParts.push(chunks[i].data)
  }

  if (!ihdr) throw new Error("no IHDR")
  var width = readU32(ihdr, 0)
  var height = readU32(ihdr, 4)

  var totalIdat = 0
  idatParts.forEach(function(p) { totalIdat += p.length })
  var compressed = new Uint8Array(totalIdat)
  var off = 0
  idatParts.forEach(function(p) { compressed.set(p, off); off += p.length })

  return inflate(compressed.slice(2)).then(function(raw) {
    var pixels = unfilter(raw, width, height)

    var payloadLen = readU32(pixels, 0)
    if (payloadLen > pixels.length - 4) throw new Error("payload length exceeds data")

    var payload = pixels.slice(4, 4 + payloadLen)
    return payload
  })
}

PngDecode.decodeToString = function(buf) {
  return PngDecode.decode(buf).then(function(payload) {
    return new TextDecoder().decode(payload)
  })
}

;
var Sandbox = AC.Sandbox = {}

var SANDBOX_ATTRS = "allow-scripts allow-forms allow-popups allow-modals allow-downloads"
var AC_ATTR = "data-ac"

var _svg = null
var _iframe = null

Sandbox.create = function(html) {
  Sandbox.destroy()

  _svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  _svg.setAttribute(AC_ATTR, "1")
  _svg.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483646;border:none;display:none"

  var fo = document.createElementNS("http://www.w3.org/2000/svg", "foreignObject")
  fo.setAttribute("width", "100%")
  fo.setAttribute("height", "100%")

  _iframe = document.createElement("iframe")
  _iframe.setAttribute("sandbox", SANDBOX_ATTRS)
  _iframe.setAttribute("referrerpolicy", "no-referrer")
  _iframe.style.cssText = "width:100%;height:100%;border:none;background:transparent"
  _iframe.srcdoc = html

  fo.appendChild(_iframe)
  _svg.appendChild(fo)
  document.body.appendChild(_svg)

  return { svg: _svg, iframe: _iframe }
}

Sandbox.show = function() {
  if (_svg) _svg.style.display = ""
}

Sandbox.hide = function() {
  if (_svg) _svg.style.display = "none"
}

Sandbox.setOverlay = function() {
  if (_svg) {
    _svg.style.pointerEvents = "none"
    _svg.style.background = "transparent"
  }
}

Sandbox.destroy = function() {
  if (_svg) {
    _svg.remove()
    _svg = null
    _iframe = null
  }
}

Sandbox.reload = function(html) {
  if (_iframe) _iframe.srcdoc = html
}

Sandbox.getIframe = function() {
  return _iframe
}

Sandbox.takeover = function() {
  var children = Array.from(document.body.children)
  for (var i = 0; i < children.length; i++) {
    if (!children[i].hasAttribute(AC_ATTR)) {
      children[i].remove()
    }
  }
  Sandbox.show()
}

;
var Loader = AC.Loader = {}

Loader.fetchView = function(url) {
  return fetch(url, { cache: "no-store" }).then(function(r) {
    if (!r.ok) throw new Error("view " + r.status)
    var ct = (r.headers.get("content-type") || "").toLowerCase()

    if (ct.indexOf("image/png") !== -1) {
      return r.arrayBuffer().then(function(buf) {
        return PngDecode.decodeToString(buf)
      })
    }

    return r.text().then(function(text) {
      if (ct.indexOf("text/html") !== -1) return text
      return "<!DOCTYPE html><html><head><meta charset=\"utf-8\"></head><body><pre>" +
        text.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</pre></body></html>"
    })
  })
}

Loader.buildPage = function(pageHtml) {
  var hijackCode = Hijack.generate(location.origin)
  var script = "<script>" + hijackCode + "<\/script>"
  return injectIntoHead(pageHtml, script)
}

Loader.buildMinimalPage = function() {
  var hijackCode = Hijack.generate(location.origin)
  return "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><script>" +
    hijackCode + "<\/script></head><body></body></html>"
}

function injectIntoHead(html, script) {
  var headMatch = html.match(/<head[^>]*>/i)
  if (headMatch) {
    var pos = headMatch.index + headMatch[0].length
    return html.slice(0, pos) + script + html.slice(pos)
  }

  var htmlMatch = html.match(/<html[^>]*>/i)
  if (htmlMatch) {
    var pos = htmlMatch.index + htmlMatch[0].length
    return html.slice(0, pos) + "<head>" + script + "</head>" + html.slice(pos)
  }

  return "<!DOCTYPE html><html><head>" + script + "</head><body>" + html + "</body></html>"
}

;
var UI = AC.UI = {}

var _overlay = null
var AC_ATTR = "data-ac"

var BASE_STYLE = "position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483647;" +
  "display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;"

function createOverlay() {
  if (_overlay) _overlay.remove()
  _overlay = document.createElement("div")
  _overlay.setAttribute(AC_ATTR, "1")
  _overlay.style.cssText = BASE_STYLE + "background:rgba(0,0,0,0.85);color:#fff;flex-direction:column;gap:16px"
  document.body.appendChild(_overlay)
  return _overlay
}

UI.showLoading = function(text) {
  var el = createOverlay()
  el.innerHTML =
    '<div style="width:40px;height:40px;border:3px solid rgba(255,255,255,0.2);border-top-color:#fff;border-radius:50%;animation:ac-spin 0.8s linear infinite"></div>' +
    '<div style="font-size:14px;opacity:0.8">' + (text || "Loading...") + '</div>' +
    '<style>@keyframes ac-spin{to{transform:rotate(360deg)}}</style>'
}

UI.showRetry = function(label, onRetry) {
  var el = createOverlay()
  el.innerHTML =
    '<div style="font-size:16px;margin-bottom:8px">Failed to load: ' + (label || "module") + '</div>' +
    '<button id="ac-retry-btn" style="padding:8px 24px;background:#fff;color:#000;border:none;border-radius:6px;font-size:14px;cursor:pointer">Retry</button>'

  var btn = el.querySelector("#ac-retry-btn")
  btn.onclick = function() {
    UI.hideAll()
    if (onRetry) onRetry()
  }
}

UI.showError = function(text) {
  var el = createOverlay()
  el.innerHTML = '<div style="font-size:14px;color:#ff6b6b">' + (text || "Error") + '</div>'
}

UI.hideAll = function() {
  if (_overlay) {
    _overlay.remove()
    _overlay = null
  }
}

;
AC.init = function(opts) {
  if (AC._booted) return
  AC._booted = true

  opts = opts || {}
  var configRaw = opts.config || extractConfig()
  var cfg = Config.parse(configRaw)
  AC._config = cfg

  UI.showLoading("Initializing...")

  initSandbox().then(function() {
    return initDownloads(opts, cfg)
  }).then(function(dl) {
    var tasks = []

    if (cfg.kag) {
      tasks.push(initKAGSetup(opts, cfg, dl))
    }

    if (cfg.view) {
      tasks.push(initView(cfg))
    }

    return Promise.all(tasks)
  }).then(function() {
    Intercept.install()

    if (!cfg.takeover && cfg.view) {
      Registration.start()
    }

    UI.hideAll()
    console.log("[AC] ready v" + AC.VERSION + " (" + AC.BUILD_HASH + ")")
  }).catch(function(err) {
    console.error("[AC] init failed:", err)
    UI.showError("Init failed: " + err.message)
  })
}

function extractConfig() {
  var re = /\[\[\[SYSTEM_PROMPT([\s\S]*?)\]\]\]/
  var els = document.querySelectorAll("script, textarea, div")
  for (var i = 0; i < els.length; i++) {
    var text = els[i].textContent || els[i].value || ""
    var m = re.exec(text)
    if (m) return m[1].trim()
  }

  var body = document.body ? document.body.innerText : ""
  var m2 = re.exec(body)
  if (m2) return m2[1].trim()

  return ""
}

function initSandbox() {
  var html = Loader.buildMinimalPage()
  var result = Sandbox.create(html)
  Bridge.init(result.iframe)

  return new Promise(function(resolve) {
    Bridge.once(MSG.READY, function() { resolve() })
    setTimeout(resolve, 3000)
  })
}

function initDownloads(opts, cfg) {
  var dl = { wasmBytes: null, modelBuffers: {} }
  var tasks = []

  if (cfg.kag) {
    var wasmUrl = (opts.base || "") + "kag/ac-wasm.wasm"
    tasks.push(
      ModelFetch.download(wasmUrl).then(function(buf) {
        dl.wasmBytes = buf
      }).catch(function(err) {
        console.warn("[AC] WASM download skipped:", err.message)
      })
    )
  }

  var models = opts.models || []
  if (models.length > 0) {
    tasks.push(
      ModelFetch.downloadAll(models).then(function(results) {
        dl.modelBuffers = results
      }).catch(function(err) {
        console.warn("[AC] model download failed:", err.message)
      })
    )
  }

  return Promise.all(tasks).then(function() { return dl })
}

function initKAGSetup(opts, cfg, dl) {
  UI.showLoading("Loading KAG...")

  var wasmReady = dl.wasmBytes
    ? KAG.initWasm(dl.wasmBytes)
    : Promise.resolve()

  return wasmReady.then(function() {
    return KAG.initWorkers(opts, dl.modelBuffers)
  }).then(function() {
    if (cfg.data) {
      return Retry.run(function() {
        return KAG.initData(cfg.data)
      }, "KAG data").catch(function(err) {
        console.error("[AC] KAG data load failed:", err)
      })
    }
  }).then(function() {
    KAG.setReady()
    KagUI.create()
  })
}

function initView(cfg) {
  UI.showLoading("Loading view...")

  return Retry.run(function() {
    return Loader.fetchView(cfg.view)
  }, "view").then(function(html) {
    var fullHtml = Loader.buildPage(html)
    Sandbox.reload(fullHtml)

    return new Promise(function(resolve) {
      Bridge.once(MSG.READY, function() {
        if (cfg.takeover) {
          Sandbox.takeover()
        } else {
          Sandbox.show()
          Sandbox.setOverlay()
        }
        resolve()
      })

      setTimeout(function() {
        Sandbox.show()
        resolve()
      }, 5000)
    })
  })
}
