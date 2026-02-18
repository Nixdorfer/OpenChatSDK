;(function() {
if (window.AC_SDK) return;
var M = {"core.js":"af1db033","kag/kag.js":"5c64939a"};
var O = ["core.js","kag/kag.js"];
var W = {"db":"kag/db.js","embed":"kag/embed.js"};
var Models = [{"family":"BGE","variation":"large-v1.5","description":{"zh":"BGE系列中效果最好的模型 体积较大 性能消耗较大 适合较高性能的移动设备运行"},"url":{"config":"https://huggingface.co/Xenova/bge-large-zh-v1.5/resolve/main/config.json","special_tokens_map":"https://huggingface.co/Xenova/bge-large-zh-v1.5/resolve/main/special_tokens_map.json","tokenizer_config":"https://huggingface.co/Xenova/bge-large-zh-v1.5/resolve/main/tokenizer_config.json","tokenizer":"https://huggingface.co/Xenova/bge-large-zh-v1.5/resolve/main/tokenizer.json","model":[{"type":"int8","size":"312 MB","url":"https://huggingface.co/Xenova/bge-large-zh-v1.5/resolve/main/onnx/model_quantized.onnx"},{"type":"q4fp16","size":"205 MB","url":"https://huggingface.co/Xenova/bge-large-zh-v1.5/resolve/main/onnx/model_q4f16.onnx"}]}},{"family":"BGE","variation":"base-v1.5","description":{"zh":"BGE系列中较为均衡的模型 体积较小 适合一般移动设备运行"},"url":{"config":"https://huggingface.co/Xenova/bge-base-zh-v1.5/resolve/main/config.json","special_tokens_map":"https://huggingface.co/Xenova/bge-base-zh-v1.5/resolve/main/special_tokens_map.json","tokenizer_config":"https://huggingface.co/Xenova/bge-base-zh-v1.5/resolve/main/tokenizer_config.json","tokenizer":"https://huggingface.co/Xenova/bge-base-zh-v1.5/resolve/main/tokenizer.json","model":[{"type":"int8","size":"98 MB","url":"https://huggingface.co/Xenova/bge-base-zh-v1.5/resolve/main/onnx/model_quantized.onnx"}]}},{"family":"BGE","variation":"small-v1.5","description":{"zh":"BGE系列中体积最小的模型 性能消耗极小 适合性能受限平台运行"},"url":{"config":"https://huggingface.co/Xenova/bge-small-zh-v1.5/resolve/main/config.json","special_tokens_map":"https://huggingface.co/Xenova/bge-small-zh-v1.5/resolve/main/special_tokens_map.json","tokenizer_config":"https://huggingface.co/Xenova/bge-small-zh-v1.5/resolve/main/tokenizer_config.json","tokenizer":"https://huggingface.co/Xenova/bge-small-zh-v1.5/resolve/main/tokenizer.json","model":[{"type":"int8","size":"23 MB","url":"https://huggingface.co/Xenova/bge-small-zh-v1.5/resolve/main/onnx/model_quantized.onnx"}]}},{"family":"Qwen","variation":"3-0.6B","description":{"zh":"千问3模型 体积较大 适合高性能移动设备或PC端运行"},"url":{"config":"https://huggingface.co/onnx-community/Qwen3-Embedding-0.6B-ONNX/resolve/main/config.json","special_tokens_map":"https://huggingface.co/onnx-community/Qwen3-Embedding-0.6B-ONNX/resolve/main/special_tokens_map.json","tokenizer_config":"https://huggingface.co/onnx-community/Qwen3-Embedding-0.6B-ONNX/resolve/main/tokenizer_config.json","tokenizer":"https://huggingface.co/onnx-community/Qwen3-Embedding-0.6B-ONNX/resolve/main/tokenizer.json","model":[{"type":"int8","size":"585 MB","url":"https://huggingface.co/onnx-community/Qwen3-Embedding-0.6B-ONNX/resolve/main/onnx/model_quantized.onnx"},{"type":"q4fp16","size":"541 MB","url":"https://huggingface.co/onnx-community/Qwen3-Embedding-0.6B-ONNX/resolve/main/onnx/model_q4f16.onnx"}]}},{"family":"Text2Vec","variation":"base","description":{"zh":"T2V模型 体积适中 适合一般移动设备运行"},"url":{"config":"https://huggingface.co/Xenova/text2vec-base-chinese-sentence/resolve/main/config.json","special_tokens_map":"https://huggingface.co/Xenova/text2vec-base-chinese-sentence/resolve/main/special_tokens_map.json","tokenizer_config":"https://huggingface.co/Xenova/text2vec-base-chinese-sentence/resolve/main/tokenizer_config.json","tokenizer":"https://huggingface.co/Xenova/text2vec-base-chinese-sentence/resolve/main/tokenizer.json","model":[{"type":"int8","size":"113 MB","url":"https://huggingface.co/Xenova/text2vec-base-chinese-sentence/resolve/main/onnx/model_quantized.onnx"}]}},{"family":"MultiLingual","variation":"e5-small","description":{"zh":"多语言模型 体积适中 适合一般移动设备运行","en":"Multilingual model, compatible with most mobile devices","de":"Multilinguales Modell, kompatibel mit den meisten Mobilgeräten","fr":"Modèle multilingue, compatible avec la plupart des appareils mobiles","ja":"多言語モデル、ほとんどの携帯電話に対応","ko":"다국어 모델, 대부분의 모바일 기기에 호환","es":"Modelo multilingüe, compatible con la mayoría de los dispositivos móviles","it":"Modello multilingue, compatibile con la maggior parte dei dispositivi mobili","pt":"Modelo multilingue, compatível com a maioria dos dispositivos móveis","ru":"Многоязычный модель, совместимый с большинством мобильных устройств","tr":"Çok dilli model, çoğu mobil cihazla uyumlu","ar":"نموذج متعدد اللغات، متوافق مع أغلب الأجهزة المحمولة","hi":"बहुभाषी मॉडल, अधिकतर मोबाइल डिवाइसों के साथ संगत","bn":"বহুভাষী মডেল, বেশিরভাগ মোবাইল ডিভাইসগুলির সাথে সংগত","mr":"बहुभाषी मॉडल, अधिकतर मोबाइल डिवाइसों के साथ संगत","pa":"ਬਹੁਭਾਸੀ ਮੋਡਲ, ਅਧਿਕਤਰ ਮੋਬਾਈਲ ਡਿਵਾਈਸਾਂ ਦੇ ਸਾਥੇ ਸਂਗਤ","ta":"பலவகையான மாதிரி, பெரும்பாலான மொழிகளுடன் ஒத்திசைவாதமானது","te":"బహుళభాషా మాడెల్, పెద్ద భాగం భాషలతో సంగతం","ur":"متعدد اللغات, متوافق مع أغلب الأجهزة المحمولة","vi":"Mô hình đa ngôn ngữ, tương thích với hầu hết các thiết bị di động"},"url":{"config":"https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/config.json","special_tokens_map":"https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/special_tokens_map.json","tokenizer_config":"https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/tokenizer_config.json","tokenizer":"https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/tokenizer.json","model":[{"type":"int8","size":"112 MB","url":"https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/onnx/model_quantized.onnx"},{"type":"q4fp16","size":"195 MB","url":"https://huggingface.co/Xenova/multilingual-e5-small/resolve/main/onnx/model_q4f16.onnx"}]}}];
var V = "1.1.0";
var B = "af168420";
var DB = 'ac-sdk';
var ST = 'm';

function openDB() {
  return new Promise(function(ok, no) {
    var r = indexedDB.open(DB, 1);
    r.onupgradeneeded = function() { if (!r.result.objectStoreNames.contains(ST)) r.result.createObjectStore(ST) };
    r.onsuccess = function() { ok(r.result) };
    r.onerror = function() { no(r.error) };
  });
}

function dbGet(db, k) {
  return new Promise(function(ok, no) {
    var t = db.transaction(ST, 'readonly');
    var r = t.objectStore(ST).get(k);
    r.onsuccess = function() { ok(r.result || null) };
    r.onerror = function() { no(r.error) };
  });
}

function dbPut(db, k, v) {
  return new Promise(function(ok, no) {
    var t = db.transaction(ST, 'readwrite');
    var r = t.objectStore(ST).put(v, k);
    r.onsuccess = function() { ok() };
    r.onerror = function() { no(r.error) };
  });
}

function sha256(text) {
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function(buf) {
    var a = new Uint8Array(buf), h = '';
    for (var i = 0; i < a.length; i++) h += (a[i] < 16 ? '0' : '') + a[i].toString(16);
    return h.slice(0, 8);
  });
}

function load(db, base, name) {
  return dbGet(db, name).then(function(cached) {
    if (cached && cached.hash === M[name]) return cached.code;
    return fetch(base + name, { cache: 'no-store' }).then(function(r) {
      if (!r.ok) throw new Error(name + ' ' + r.status);
      return r.text();
    }).then(function(code) {
      return sha256(code).then(function(h) {
        if (h !== M[name]) throw new Error(name + ' integrity: ' + h + '!=' + M[name]);
        return dbPut(db, name, { hash: h, code: code }).then(function() { return code; });
      });
    });
  });
}

function sync(base) {
  return openDB().then(function(db) {
    return Promise.all(O.map(function(name) { return load(db, base, name); })).then(function(codes) {
      db.close();
      return codes;
    });
  });
}

function retry(fn, n) {
  n = n || 0;
  return fn().catch(function(err) {
    if (n >= 30) throw err;
    console.warn('[AC] load attempt ' + (n + 1) + ' failed: ' + err.message);
    return new Promise(function(ok) { setTimeout(ok, 2000) }).then(function() { return retry(fn, n + 1) });
  });
}

window.AC_SDK = {
  version: V,
  build: B,
  boot: function(opts) {
    if (this._p) return this._p;
    opts = opts || {};
    var base = opts.base || '';
    for (var k in W) opts[k + 'WorkerUrl'] = base + W[k];
    opts.models = Models;
    if (!opts.roleId) opts.roleId = new URLSearchParams(location.search).get('roleId') || '';
    var self = this;
    self._p = retry(function() { return sync(base) }).then(function(parts) {
      new Function(parts.join('\n;\n'))();
      if (window.AC && AC.init) AC.init(opts);
    }).catch(function(err) {
      self._p = null;
      throw err;
    });
    return self._p;
  }
};
})();
