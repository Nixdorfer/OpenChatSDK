var db = null
var sqlite3 = null
var currentDbName = null
var _crashed = false
var _queue = Promise.resolve()
var _version = "2.2.0"

var WA_SQLITE_BASE = "https://cdn.jsdelivr.net/npm/wa-sqlite@1.0.0/"
var WA_SQLITE_DIST = WA_SQLITE_BASE + "dist/"

function enqueue(fn) {
	_queue = _queue.then(fn, function() { return fn() })
	return _queue
}

async function loadWaSqlite() {
	var emsMod = await import(WA_SQLITE_DIST + "wa-sqlite-async.mjs")
	var api = await import(WA_SQLITE_BASE + "src/sqlite-api.js")
	var wasmUrl = WA_SQLITE_DIST + "wa-sqlite-async.wasm"
	var instance = await emsMod.default({ locateFile: function(f) { return f.endsWith(".wasm") ? wasmUrl : f } })
	sqlite3 = api.Factory(instance)
	_crashed = false
	return sqlite3
}

async function openDb(name) {
	if (db && currentDbName === name && !_crashed) return { persistent: false }
	if (db) { try { await sqlite3.close(db) } catch (e) {} db = null }
	_crashed = false
	await loadWaSqlite()
	db = await sqlite3.open_v2(":memory:", 0x00000006)
	currentDbName = name
	await initSchema()
	return { persistent: false }
}

async function initSchema() {
	await sqlite3.exec(db, "PRAGMA journal_mode=MEMORY")
	await sqlite3.exec(db, "PRAGMA synchronous=OFF")
	await sqlite3.exec(db, [
		"CREATE TABLE IF NOT EXISTS entities (id TEXT PRIMARY KEY, data TEXT NOT NULL, updated REAL DEFAULT 0)",
		"CREATE TABLE IF NOT EXISTS relations (key TEXT PRIMARY KEY, data TEXT NOT NULL, updated REAL DEFAULT 0)",
		"CREATE TABLE IF NOT EXISTS events (id TEXT PRIMARY KEY, data TEXT NOT NULL, timestamp REAL DEFAULT 0)",
		"CREATE TABLE IF NOT EXISTS vectors (id TEXT PRIMARY KEY, dim INTEGER, data BLOB)",
		"CREATE TABLE IF NOT EXISTS overrides (rowid INTEGER PRIMARY KEY AUTOINCREMENT, data TEXT NOT NULL, timestamp REAL DEFAULT 0)",
		"CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)",
		"CREATE TABLE IF NOT EXISTS imported_ids (msg_id TEXT PRIMARY KEY, imported_at REAL DEFAULT 0)"
	].join(";"))
}

async function ensureDb() {
	if (_crashed) {
		var name = currentDbName || "default"
		db = null
		sqlite3 = null
		await loadWaSqlite()
		db = await sqlite3.open_v2(":memory:", 0x00000006)
		currentDbName = name
		await initSchema()
		_crashed = false
	}
	if (db && sqlite3) return
	throw new Error("db not initialized")
}

async function exec(sql, params) {
	await ensureDb()
	if (params) {
		var results = []
		var columns = null
		for await (var stmt of sqlite3.statements(db, sql)) {
			if (stmt === null) break
			sqlite3.bind_collection(stmt, params)
			while (await sqlite3.step(stmt) === 100) {
				if (!columns) columns = sqlite3.column_names(stmt)
				var row = sqlite3.row(stmt)
				var obj = {}
				for (var i = 0; i < columns.length; i++) obj[columns[i]] = row[i]
				results.push(obj)
			}
		}
		return results
	}
	var results = []
	await sqlite3.exec(db, sql, function(row, columns) {
		var obj = {}
		for (var i = 0; i < columns.length; i++) obj[columns[i]] = row[i]
		results.push(obj)
	})
	return results
}

async function run(sql, params) {
	await ensureDb()
	if (params) {
		for await (var stmt of sqlite3.statements(db, sql)) {
			if (stmt === null) break
			sqlite3.bind_collection(stmt, params)
			await sqlite3.step(stmt)
		}
	} else {
		await sqlite3.exec(db, sql)
	}
	return sqlite3.changes(db)
}

async function upsertEntity(json) {
	var e = JSON.parse(json)
	await run(
		"INSERT OR REPLACE INTO entities (id, data, updated) VALUES (?, ?, ?)",
		[e.id, json, e.updated || 0]
	)
}

async function removeEntity(id) {
	await run("DELETE FROM entities WHERE id=?", [id])
	await run("DELETE FROM vectors WHERE id=?", [id])
}

async function upsertRelation(json) {
	var r = JSON.parse(json)
	await run(
		"INSERT OR REPLACE INTO relations (key, data, updated) VALUES (?, ?, ?)",
		[r.key, json, r.updated || 0]
	)
}

async function removeRelation(key) {
	await run("DELETE FROM relations WHERE key=?", [key])
}

async function addEvent(json) {
	var ev = JSON.parse(json)
	await run(
		"INSERT OR REPLACE INTO events (id, data, timestamp) VALUES (?, ?, ?)",
		[ev.id, json, ev.timestamp || 0]
	)
}

async function removeEvent(id) {
	await run("DELETE FROM events WHERE id=?", [id])
}

async function setVector(id, dim, data) {
	var f32 = data instanceof Float32Array ? data : new Float32Array(data.buffer || data)
	var buf = new Uint8Array(f32.buffer, f32.byteOffset, f32.byteLength)
	await run(
		"INSERT OR REPLACE INTO vectors (id, dim, data) VALUES (?, ?, ?)",
		[id, dim, buf]
	)
}

async function removeVector(id) {
	await run("DELETE FROM vectors WHERE id=?", [id])
}

async function addOverride(json, timestamp) {
	await run(
		"INSERT INTO overrides (data, timestamp) VALUES (?, ?)",
		[json, timestamp || 0]
	)
}

async function setMeta(key, value) {
	await run(
		"INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)",
		[key, value]
	)
}

async function getMeta(key) {
	var rows = await exec("SELECT value FROM meta WHERE key=?", [key])
	return rows.length ? rows[0].value : null
}

async function loadAll() {
	await ensureDb()
	var entities = await exec("SELECT data FROM entities")
	var relations = await exec("SELECT data FROM relations")
	var events = await exec("SELECT data FROM events")
	var vectors = await exec("SELECT id, dim, data FROM vectors")
	var overrides = await exec("SELECT data FROM overrides ORDER BY rowid")
	var meta = await exec("SELECT key, value FROM meta")
	return {
		entities: entities.map(function(r) { return r.data }),
		relations: relations.map(function(r) { return r.data }),
		events: events.map(function(r) { return r.data }),
		vectors: vectors.map(function(r) {
			if (!r.data) return { id: r.id, dim: r.dim, data: null }
			var raw = r.data instanceof Uint8Array ? r.data : new Uint8Array(r.data.buffer || r.data)
			var aligned = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength))
			return { id: r.id, dim: r.dim, data: Array.from(aligned) }
		}),
		overrides: overrides.map(function(r) { return r.data }),
		meta: meta.reduce(function(m, r) { m[r.key] = r.value; return m }, {})
	}
}

async function clearAll() {
	await ensureDb()
	await sqlite3.exec(db, "DELETE FROM entities; DELETE FROM relations; DELETE FROM events; DELETE FROM vectors; DELETE FROM overrides; DELETE FROM meta; DELETE FROM imported_ids")
}

async function removeEntitiesBatch(ids) {
	await ensureDb()
	await sqlite3.exec(db, "BEGIN")
	try {
		for (var i = 0; i < ids.length; i++) {
			await run("DELETE FROM entities WHERE id=?", [ids[i]])
			await run("DELETE FROM vectors WHERE id=?", [ids[i]])
		}
		await sqlite3.exec(db, "COMMIT")
	} catch (e) {
		try { await sqlite3.exec(db, "ROLLBACK") } catch (e2) {}
		throw e
	}
}

async function removeRelationsBatch(keys) {
	await ensureDb()
	await sqlite3.exec(db, "BEGIN")
	try {
		for (var i = 0; i < keys.length; i++) {
			await run("DELETE FROM relations WHERE key=?", [keys[i]])
		}
		await sqlite3.exec(db, "COMMIT")
	} catch (e) {
		try { await sqlite3.exec(db, "ROLLBACK") } catch (e2) {}
		throw e
	}
}

async function getImportedIds() {
	var rows = await exec("SELECT msg_id FROM imported_ids")
	return rows.map(function(r) { return r.msg_id })
}

async function addImportedId(msgId) {
	await run("INSERT OR IGNORE INTO imported_ids (msg_id, imported_at) VALUES (?, ?)", [String(msgId), Date.now()])
}

async function removeImportedId(msgId) {
	await run("DELETE FROM imported_ids WHERE msg_id=?", [String(msgId)])
}

async function addImportedIdsBatch(ids) {
	await ensureDb()
	await sqlite3.exec(db, "BEGIN")
	try {
		for (var i = 0; i < ids.length; i++) {
			await run("INSERT OR IGNORE INTO imported_ids (msg_id, imported_at) VALUES (?, ?)", [String(ids[i]), Date.now()])
		}
		await sqlite3.exec(db, "COMMIT")
	} catch (e) {
		try { await sqlite3.exec(db, "ROLLBACK") } catch (e2) {}
		throw e
	}
}

async function closeDb() {
	if (db) { try { await sqlite3.close(db) } catch (e) {} db = null; currentDbName = null }
	_crashed = false
}

var HANDLERS = {
	open: function(msg) { return openDb(msg.name) },
	close: function() { return closeDb() },
	upsertEntity: function(msg) { return upsertEntity(msg.json) },
	removeEntity: function(msg) { return removeEntity(msg.id) },
	upsertRelation: function(msg) { return upsertRelation(msg.json) },
	removeRelation: function(msg) { return removeRelation(msg.key) },
	addEvent: function(msg) { return addEvent(msg.json) },
	removeEvent: function(msg) { return removeEvent(msg.id) },
	setVector: function(msg) { return setVector(msg.id, msg.dim, msg.data) },
	removeVector: function(msg) { return removeVector(msg.id) },
	addOverride: function(msg) { return addOverride(msg.json, msg.timestamp) },
	setMeta: function(msg) { return setMeta(msg.key, msg.value) },
	getMeta: function(msg) { return getMeta(msg.key) },
	loadAll: function() { return loadAll() },
	clearAll: function() { return clearAll() },
	removeEntitiesBatch: function(msg) { return removeEntitiesBatch(msg.ids) },
	removeRelationsBatch: function(msg) { return removeRelationsBatch(msg.keys) },
	getImportedIds: function() { return getImportedIds() },
	addImportedId: function(msg) { return addImportedId(msg.msgId) },
	addImportedIdsBatch: function(msg) { return addImportedIdsBatch(msg.ids) },
	removeImportedId: function(msg) { return removeImportedId(msg.msgId) }
}

self.onmessage = function(ev) {
	var msg = ev.data
	var handler = HANDLERS[msg.type]
	if (!handler) {
		self.postMessage({ id: msg.id, error: "unknown:" + msg.type })
		return
	}
	var msgId = msg.id
	enqueue(function() {
		return handler(msg).then(function(result) {
			self.postMessage({ id: msgId, result: result })
		}).catch(function(err) {
			var isWasmCrash = err && (String(err).indexOf("memory access out of bounds") >= 0 || String(err).indexOf("unreachable") >= 0)
			if (isWasmCrash) _crashed = true
			self.postMessage({ id: msgId, error: String(err) })
		})
	})
}
