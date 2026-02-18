var pipeline = null
var _modelName = null
var _libBase = ""
var _origFetch = self.fetch.bind(self)
var MODEL_KEY = "onnx-model"
var IDB_NAME = "ac-model-cache"
var IDB_STORE = "blobs"
var IDB_VERSION = 2
var _modelBuf = null
var _inflight = null

function openModelCache() {
	return new Promise(function(resolve, reject) {
		var req = indexedDB.open(IDB_NAME, IDB_VERSION)
		req.onupgradeneeded = function(e) {
			var idb = e.target.result
			if (!idb.objectStoreNames.contains(IDB_STORE)) idb.createObjectStore(IDB_STORE)
		}
		req.onsuccess = function(e) { resolve(e.target.result) }
		req.onerror = function(e) { reject(e.target.error) }
	})
}

function idbGet(db, key) {
	return new Promise(function(resolve, reject) {
		var tx = db.transaction(IDB_STORE, "readonly")
		var req = tx.objectStore(IDB_STORE).get(key)
		req.onsuccess = function() { resolve(req.result) }
		req.onerror = function() { reject(req.error) }
	})
}

function idbPut(db, key, value) {
	return new Promise(function(resolve, reject) {
		var tx = db.transaction(IDB_STORE, "readwrite")
		var req = tx.objectStore(IDB_STORE).put(value, key)
		req.onsuccess = function() { resolve() }
		req.onerror = function() { reject(req.error) }
	})
}

function _storeModel(buf) {
	_modelBuf = buf
	return openModelCache().then(function(db) {
		return idbPut(db, MODEL_KEY, buf)
	}).catch(function() {})
}

function _ensureModel() {
	if (_modelBuf) return Promise.resolve(_modelBuf)
	if (_inflight) return _inflight

	_inflight = openModelCache().then(function(db) {
		return idbGet(db, MODEL_KEY)
	}).catch(function() {
		return null
	}).then(function(cached) {
		_inflight = null
		if (cached) {
			_modelBuf = cached
			return cached
		}
		return Promise.reject(new Error("model not loaded"))
	}).catch(function(err) {
		_inflight = null
		throw err
	})

	return _inflight
}

function _makeOnnxResponse(buf) {
	return new Response(buf.slice(0), {
		status: 200,
		headers: {
			"Content-Type": "application/octet-stream",
			"Content-Length": String(buf.byteLength)
		}
	})
}

async function fetchChunked(url, opts) {
	if (!/\.onnx(\?|$)/.test(url)) return _origFetch(url, opts)
	var buf = await _ensureModel()
	return _makeOnnxResponse(buf)
}

self.fetch = fetchChunked

async function initPipeline(libBase) {
	_libBase = libBase || ""
	if (!_libBase) throw new Error("libBase is required")
	var transformersUrl = _libBase + "transformers.min.js"
	var mod = await import(transformersUrl)
	mod.env.allowLocalModels = true
	mod.env.allowRemoteModels = false
	mod.env.localModelPath = _libBase
	mod.env.useBrowserCache = false
	_modelName = "./"
	pipeline = await mod.pipeline("feature-extraction", _modelName, {
		quantized: true,
		progress_callback: function(p) {
			if (p && p.status) {
				self.postMessage({
					type: "progress",
					status: p.status,
					file: p.file || "",
					progress: p.progress || 0,
					loaded: p.loaded || 0,
					total: p.total || 0
				})
			}
		}
	})
}

async function embed(text) {
	var output = await pipeline(text, { pooling: "mean", normalize: true })
	return new Float32Array(output.data)
}

self.onmessage = async function(e) {
	var msg = e.data
	try {
		if (msg.type === "model-loaded") {
			var models = msg.models || []
			for (var i = 0; i < models.length; i++) {
				await _storeModel(models[i].buffer)
			}
			self.postMessage({ type: "model-stored", count: models.length })
		} else if (msg.type === "init") {
			await initPipeline(msg.libBase)
			self.postMessage({ type: "ready" })
		} else if (msg.type === "embed") {
			var vec = await embed(msg.text)
			self.postMessage({ type: "embedded", id: msg.id, vector: vec }, [vec.buffer])
		} else if (msg.type === "embedBatch") {
			var results = []
			var transfers = []
			for (var i = 0; i < msg.items.length; i++) {
				var vec = await embed(msg.items[i].text)
				results.push({ id: msg.items[i].id, vector: vec })
				transfers.push(vec.buffer)
			}
			self.postMessage({ type: "batchEmbedded", batchId: msg.batchId, results: results }, transfers)
		} else if (msg.type === "status") {
			self.postMessage({ type: "status", ready: !!pipeline, model: _modelName })
		}
	} catch (err) {
		self.postMessage({ type: "error", message: String(err) })
	}
}
