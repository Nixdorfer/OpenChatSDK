(function() {
/* @ts-self-types="./ac_wasm.d.ts" */

/**
 * @param {string} ctx
 * @param {number} msg_limit
 * @returns {string}
 */
function agent_build_injection(ctx, msg_limit) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(ctx, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._0(retptr, ptr0, len0, msg_limit);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

function agent_clear_pending_req() {
    wasm._1();
}

function agent_clear_state() {
    wasm._2();
}

/**
 * @param {string} ctx
 * @returns {number}
 */
function agent_count_ctx_lines(ctx) {
    const ptr0 = passStringToWasm0(ctx, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._3(ptr0, len0);
    return ret >>> 0;
}

/**
 * @returns {string}
 */
function agent_get_data_log() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._4(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function agent_get_history_json() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._5(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function agent_get_last_location() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._6(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function agent_get_pending_req() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._7(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function agent_get_session_id() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._8(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {number}
 */
function agent_get_turn_count() {
    const ret = wasm._9();
    return ret >>> 0;
}

/**
 * @returns {string}
 */
function agent_init_state() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._10(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} raw_text
 * @param {string} user_message
 * @param {number} ts_override
 * @returns {string}
 */
function agent_process_response(raw_text, user_message, ts_override) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(raw_text, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(user_message, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._11(retptr, ptr0, len0, ptr1, len1, ts_override);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} history_json
 * @param {number} turn_count
 * @param {string} last_location
 */
function agent_restore_state(history_json, turn_count, last_location) {
    const ptr0 = passStringToWasm0(history_json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(last_location, wasm._117, wasm._118);
    const len1 = WASM_VECTOR_LEN;
    wasm._12(ptr0, len0, turn_count, ptr1, len1);
}

/**
 * @param {Uint8Array} data
 * @returns {Uint8Array}
 */
function bin_to_png(data) {
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passArray8ToWasm0(data, wasm._117);
        const len0 = WASM_VECTOR_LEN;
        wasm._13(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var v2 = getArrayU8FromWasm0(r0, r1).slice();
        wasm._119(r0, r1 * 1, 1);
        return v2;
    } finally {
        wasm._116(16);
    }
}

/**
 * @param {boolean} mobile
 * @param {number} hw_concurrency
 * @returns {string}
 */
function build_css(mobile, hw_concurrency) {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._14(retptr, mobile, hw_concurrency);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} content
 * @param {string} injection
 * @param {string} system_prompt
 * @returns {string}
 */
function build_send_payload(content, injection, system_prompt) {
    let deferred4_0;
    let deferred4_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(content, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(injection, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(system_prompt, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        wasm._15(retptr, ptr0, len0, ptr1, len1, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred4_0 = r0;
        deferred4_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred4_0, deferred4_1, 1);
    }
}

/**
 * @param {Uint8Array} data
 * @param {string} role_id
 * @param {string} conv_id
 * @returns {Uint8Array}
 */
function cloud_encode_transport(data, role_id, conv_id) {
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passArray8ToWasm0(data, wasm._117);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(role_id, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(conv_id, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        wasm._16(retptr, ptr0, len0, ptr1, len1, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var v4 = getArrayU8FromWasm0(r0, r1).slice();
        wasm._119(r0, r1 * 1, 1);
        return v4;
    } finally {
        wasm._116(16);
    }
}

/**
 * @param {string} role_id
 * @returns {string}
 */
function cloud_prefix(role_id) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(role_id, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._17(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} role_id
 * @param {string} conv_id
 * @returns {string}
 */
function cloud_save_name(role_id, conv_id) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(role_id, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conv_id, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._18(retptr, ptr0, len0, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} role_id
 * @param {string} conv_id
 * @returns {string}
 */
function cloud_slot_key(role_id, conv_id) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(role_id, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conv_id, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._19(retptr, ptr0, len0, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {boolean} ready
 * @param {boolean} embed_ready
 * @param {number} embed_queue_len
 * @param {string} role_id
 * @param {string} conv_id
 * @param {boolean} wasm_ready
 * @param {string} kb_stats_json
 * @param {string} embed_status_json
 * @param {boolean} net_hook_installed
 * @param {string} session_id
 * @param {number} turn_count
 * @param {string} active_key
 * @param {number} active_count
 * @param {string} active_list_json
 * @returns {string}
 */
function diag_assemble(ready, embed_ready, embed_queue_len, role_id, conv_id, wasm_ready, kb_stats_json, embed_status_json, net_hook_installed, session_id, turn_count, active_key, active_count, active_list_json) {
    let deferred8_0;
    let deferred8_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(role_id, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conv_id, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(kb_stats_json, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(embed_status_json, wasm._117, wasm._118);
        const len3 = WASM_VECTOR_LEN;
        const ptr4 = passStringToWasm0(session_id, wasm._117, wasm._118);
        const len4 = WASM_VECTOR_LEN;
        const ptr5 = passStringToWasm0(active_key, wasm._117, wasm._118);
        const len5 = WASM_VECTOR_LEN;
        const ptr6 = passStringToWasm0(active_list_json, wasm._117, wasm._118);
        const len6 = WASM_VECTOR_LEN;
        wasm._20(retptr, ready, embed_ready, embed_queue_len, ptr0, len0, ptr1, len1, wasm_ready, ptr2, len2, ptr3, len3, net_hook_installed, ptr4, len4, turn_count, ptr5, len5, active_count, ptr6, len6);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred8_0 = r0;
        deferred8_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred8_0, deferred8_1, 1);
    }
}

/**
 * @param {string} messages_json
 * @param {string} imported_ids_json
 * @returns {string}
 */
function extract_and_merge_blocks(messages_json, imported_ids_json) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(messages_json, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(imported_ids_json, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._21(retptr, ptr0, len0, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} text
 * @returns {string}
 */
function extract_kag_block(text) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(text, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._22(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} messages_json
 * @param {string} imported_ids_json
 * @returns {string}
 */
function extract_kag_from_messages(messages_json, imported_ids_json) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(messages_json, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(imported_ids_json, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._23(retptr, ptr0, len0, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} nodes_json
 * @param {string} edges_json
 * @returns {string}
 */
function force_tick(nodes_json, edges_json) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(nodes_json, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(edges_json, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._24(retptr, ptr0, len0, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} ctx
 * @param {string} session_id
 * @param {number} turn_count
 * @param {number} msg_limit
 * @returns {string}
 */
function format_injection(ctx, session_id, turn_count, msg_limit) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(ctx, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(session_id, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._25(retptr, ptr0, len0, ptr1, len1, turn_count, msg_limit);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} json
 */
function kb_add_changelog_batch(json) {
    const ptr0 = passStringToWasm0(json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    wasm._26(ptr0, len0);
}

/**
 * @param {string} json
 * @returns {boolean}
 */
function kb_add_event(json) {
    const ptr0 = passStringToWasm0(json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._27(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} ids_json
 */
function kb_add_imported_ids(ids_json) {
    const ptr0 = passStringToWasm0(ids_json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    wasm._28(ptr0, len0);
}

/**
 * @param {string} query
 * @param {string} history_json
 * @param {number} budget
 * @returns {string}
 */
function kb_build_context(query, history_json, budget) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(history_json, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._29(retptr, ptr0, len0, ptr1, len1, budget);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} query
 * @param {Float32Array} query_vec
 * @param {string} history_json
 * @param {number} budget
 * @returns {string}
 */
function kb_build_context_with_vec(query, query_vec, history_json, budget) {
    let deferred4_0;
    let deferred4_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArrayF32ToWasm0(query_vec, wasm._117);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(history_json, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        wasm._30(retptr, ptr0, len0, ptr1, len1, ptr2, len2, budget);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred4_0 = r0;
        deferred4_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred4_0, deferred4_1, 1);
    }
}

/**
 * @returns {boolean}
 */
function kb_clear() {
    const ret = wasm._31();
    return ret !== 0;
}

/**
 * @param {Uint8Array} data
 * @returns {boolean}
 */
function kb_deserialize(data) {
    const ptr0 = passArray8ToWasm0(data, wasm._117);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._32(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {Uint8Array} data
 * @returns {string}
 */
function kb_deserialize_png(data) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passArray8ToWasm0(data, wasm._117);
        const len0 = WASM_VECTOR_LEN;
        wasm._33(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @returns {string}
 */
function kb_export_json() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._34(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function kb_get_all_entities() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._35(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function kb_get_all_events() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._36(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function kb_get_all_relations() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._37(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function kb_get_changelog() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._38(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function kb_get_character_names() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._39(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function kb_get_imported_ids() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._40(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} entity_id
 * @returns {string}
 */
function kb_get_relations_of(entity_id) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(entity_id, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._41(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} json
 * @returns {boolean}
 */
function kb_import_json(json) {
    const ptr0 = passStringToWasm0(json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._42(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} id
 * @returns {boolean}
 */
function kb_increment_access(id) {
    const ptr0 = passStringToWasm0(id, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._43(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} data_json
 * @param {number} timestamp
 * @param {string} last_location
 * @param {string} pending_orphans_json
 * @returns {string}
 */
function kb_merge_extracted(data_json, timestamp, last_location, pending_orphans_json) {
    let deferred4_0;
    let deferred4_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(data_json, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(last_location, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(pending_orphans_json, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        wasm._44(retptr, ptr0, len0, timestamp, ptr1, len1, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred4_0 = r0;
        deferred4_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred4_0, deferred4_1, 1);
    }
}

/**
 * @param {string} query
 * @param {string} config_json
 * @param {string} history_json
 * @param {number} now_ms
 * @returns {string}
 */
function kb_multi_recall(query, config_json, history_json, now_ms) {
    let deferred4_0;
    let deferred4_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(config_json, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(history_json, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        wasm._45(retptr, ptr0, len0, ptr1, len1, ptr2, len2, now_ms);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred4_0 = r0;
        deferred4_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred4_0, deferred4_1, 1);
    }
}

/**
 * @param {string} query
 * @param {Float32Array} query_vec
 * @param {string} config_json
 * @param {string} history_json
 * @param {number} now_ms
 * @returns {string}
 */
function kb_multi_recall_with_vec(query, query_vec, config_json, history_json, now_ms) {
    let deferred5_0;
    let deferred5_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArrayF32ToWasm0(query_vec, wasm._117);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(config_json, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(history_json, wasm._117, wasm._118);
        const len3 = WASM_VECTOR_LEN;
        wasm._46(retptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, now_ms);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred5_0 = r0;
        deferred5_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred5_0, deferred5_1, 1);
    }
}

/**
 * @param {string} raw_text
 * @returns {string}
 */
function kb_parse_response(raw_text) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(raw_text, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._47(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} id
 * @returns {boolean}
 */
function kb_remove_entity(id) {
    const ptr0 = passStringToWasm0(id, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._48(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} id
 * @returns {boolean}
 */
function kb_remove_event(id) {
    const ptr0 = passStringToWasm0(id, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._49(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} id
 * @returns {boolean}
 */
function kb_remove_imported_id(id) {
    const ptr0 = passStringToWasm0(id, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._50(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} key
 * @returns {boolean}
 */
function kb_remove_relation(key) {
    const ptr0 = passStringToWasm0(key, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._51(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} conflicts_json
 * @param {number} timestamp
 * @returns {string}
 */
function kb_resolve_conflicts(conflicts_json, timestamp) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(conflicts_json, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._52(retptr, ptr0, len0, timestamp);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} query
 * @param {number} budget_chars
 * @returns {string}
 */
function kb_retrieve(query, budget_chars) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._53(retptr, ptr0, len0, budget_chars);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} query
 * @param {Float32Array} query_vec
 * @param {number} budget_chars
 * @returns {string}
 */
function kb_retrieve_with_vec(query, query_vec, budget_chars) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArrayF32ToWasm0(query_vec, wasm._117);
        const len1 = WASM_VECTOR_LEN;
        wasm._54(retptr, ptr0, len0, ptr1, len1, budget_chars);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {number} now_ms
 * @returns {string}
 */
function kb_run_decay(now_ms) {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._55(retptr, now_ms);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {Uint8Array}
 */
function kb_serialize() {
    try {
        const retptr = wasm._116(-16);
        wasm._56(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var v1 = getArrayU8FromWasm0(r0, r1).slice();
        wasm._119(r0, r1 * 1, 1);
        return v1;
    } finally {
        wasm._116(16);
    }
}

/**
 * @returns {Uint8Array}
 */
function kb_serialize_png() {
    try {
        const retptr = wasm._116(-16);
        wasm._57(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var v1 = getArrayU8FromWasm0(r0, r1).slice();
        wasm._119(r0, r1 * 1, 1);
        return v1;
    } finally {
        wasm._116(16);
    }
}

/**
 * @param {string} id
 * @param {Float32Array} vec
 * @returns {boolean}
 */
function kb_set_entity_vector(id, vec) {
    const ptr0 = passStringToWasm0(id, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passArrayF32ToWasm0(vec, wasm._117);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm._58(ptr0, len0, ptr1, len1);
    return ret !== 0;
}

/**
 * @returns {string}
 */
function kb_stats() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._59(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} query
 * @returns {string}
 */
function kb_trie_search(query) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._60(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {number} index
 * @returns {string}
 */
function kb_undo_changelog(index) {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._61(retptr, index);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} msg_id
 * @returns {string}
 */
function kb_undo_changelog_by_msg_id(msg_id) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(msg_id, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._62(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} id
 * @param {number} score
 * @returns {boolean}
 */
function kb_update_importance(id, score) {
    const ptr0 = passStringToWasm0(id, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._63(ptr0, len0, score);
    return ret !== 0;
}

/**
 * @param {string} json
 * @returns {boolean}
 */
function kb_upsert_entity(json) {
    const ptr0 = passStringToWasm0(json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._64(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} json
 * @returns {boolean}
 */
function kb_upsert_relation(json) {
    const ptr0 = passStringToWasm0(json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._65(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {Float32Array} query_vec
 * @param {number} top_k
 * @returns {string}
 */
function kb_vector_search(query_vec, top_k) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passArrayF32ToWasm0(query_vec, wasm._117);
        const len0 = WASM_VECTOR_LEN;
        wasm._66(retptr, ptr0, len0, top_k);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} entry_json
 * @returns {bigint}
 */
function memory_add(entry_json) {
    const ptr0 = passStringToWasm0(entry_json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._67(ptr0, len0);
    return BigInt.asUintN(64, ret);
}

/**
 * @param {bigint} from_id
 * @param {bigint} to_id
 * @param {string} edge_json
 * @returns {boolean}
 */
function memory_add_graph_edge(from_id, to_id, edge_json) {
    const ptr0 = passStringToWasm0(edge_json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._68(from_id, to_id, ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} node_json
 * @returns {bigint}
 */
function memory_add_graph_node(node_json) {
    const ptr0 = passStringToWasm0(node_json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._69(ptr0, len0);
    return BigInt.asUintN(64, ret);
}

/**
 * @param {string} request_json
 * @returns {string}
 */
function memory_build_context(request_json) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(request_json, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._70(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} query
 * @returns {string}
 */
function memory_classify_query(query) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._71(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @returns {boolean}
 */
function memory_clear_working() {
    const ret = wasm._72();
    return ret !== 0;
}

/**
 * @returns {boolean}
 */
function memory_consolidate() {
    const ret = wasm._73();
    return ret !== 0;
}

/**
 * @returns {number}
 */
function memory_entity_count() {
    const ret = wasm._74();
    return ret >>> 0;
}

/**
 * @param {bigint} node_id
 * @param {string} kinds_json
 * @param {number} max_depth
 * @returns {string}
 */
function memory_find_related(node_id, kinds_json, max_depth) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(kinds_json, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._75(retptr, node_id, ptr0, len0, max_depth);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {bigint} memory_id
 * @returns {string}
 */
function memory_get(memory_id) {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._76(retptr, memory_id);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function memory_get_stats() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._77(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {bigint} observer
 * @param {bigint} target
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {string} category
 * @param {string} content
 * @param {number} importance
 * @returns {bigint}
 */
function memory_ingest_perception(observer, target, x, y, z, category, content, importance) {
    const ptr0 = passStringToWasm0(category, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(content, wasm._117, wasm._118);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm._78(observer, target, x, y, z, ptr0, len0, ptr1, len1, importance);
    return BigInt.asUintN(64, ret);
}

/**
 * @param {string} tier
 * @returns {string}
 */
function memory_list_tier(tier) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(tier, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._79(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {bigint} src_id
 * @param {bigint} dst_id
 * @returns {boolean}
 */
function memory_merge(src_id, dst_id) {
    const ret = wasm._80(src_id, dst_id);
    return ret !== 0;
}

/**
 * @param {bigint} memory_id
 * @param {string} tier
 * @returns {boolean}
 */
function memory_move_tier(memory_id, tier) {
    const ptr0 = passStringToWasm0(tier, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._81(memory_id, ptr0, len0);
    return ret !== 0;
}

/**
 * @param {Float32Array} query_embedding
 * @param {number} top_k
 * @returns {string}
 */
function memory_query_similar(query_embedding, top_k) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passArrayF32ToWasm0(query_embedding, wasm._117);
        const len0 = WASM_VECTOR_LEN;
        wasm._82(retptr, ptr0, len0, top_k);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {bigint} center_id
 * @param {number} depth
 * @returns {string}
 */
function memory_query_subgraph(center_id, depth) {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._83(retptr, center_id, depth);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {bigint} memory_id
 * @returns {boolean}
 */
function memory_reinforce(memory_id) {
    const ret = wasm._84(memory_id);
    return ret !== 0;
}

/**
 * @param {bigint} memory_id
 * @returns {boolean}
 */
function memory_remove(memory_id) {
    const ret = wasm._85(memory_id);
    return ret !== 0;
}

/**
 * @param {string} category
 * @returns {string}
 */
function memory_search(category) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(category, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._86(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {number} time
 */
function memory_set_time(time) {
    wasm._87(time);
}

/**
 * @param {bigint} memory_id
 * @param {Float32Array} embedding
 * @returns {boolean}
 */
function memory_store_embedding(memory_id, embedding) {
    const ptr0 = passArrayF32ToWasm0(embedding, wasm._117);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._88(memory_id, ptr0, len0);
    return ret !== 0;
}

/**
 * @param {number} current_time
 * @returns {string}
 */
function memory_update(current_time) {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._89(retptr, current_time);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} raw
 * @returns {string}
 */
function parse_sse(raw) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(raw, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._90(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} raw_text
 * @param {number} timestamp
 * @param {string} last_location
 * @param {string} pending_orphans_json
 * @returns {string}
 */
function process_response_core(raw_text, timestamp, last_location, pending_orphans_json) {
    let deferred4_0;
    let deferred4_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(raw_text, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(last_location, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(pending_orphans_json, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        wasm._91(retptr, ptr0, len0, timestamp, ptr1, len1, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred4_0 = r0;
        deferred4_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred4_0, deferred4_1, 1);
    }
}

/**
 * @returns {string}
 */
function recall_default_config() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._92(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @returns {string}
 */
function recall_get_config() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._93(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} query
 * @param {string} history_json
 * @param {number} now_ms
 * @returns {string}
 */
function recall_multi(query, history_json, now_ms) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(history_json, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._94(retptr, ptr0, len0, ptr1, len1, now_ms);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @param {string} query
 * @param {Float32Array} query_vec
 * @param {string} history_json
 * @param {number} now_ms
 * @returns {string}
 */
function recall_multi_vec(query, query_vec, history_json, now_ms) {
    let deferred4_0;
    let deferred4_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(query, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArrayF32ToWasm0(query_vec, wasm._117);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(history_json, wasm._117, wasm._118);
        const len2 = WASM_VECTOR_LEN;
        wasm._95(retptr, ptr0, len0, ptr1, len1, ptr2, len2, now_ms);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred4_0 = r0;
        deferred4_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred4_0, deferred4_1, 1);
    }
}

/**
 * @param {string} key
 * @param {number} val
 * @returns {boolean}
 */
function recall_set_config(key, val) {
    const ptr0 = passStringToWasm0(key, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._96(ptr0, len0, val);
    return ret !== 0;
}

/**
 * @param {Uint8Array} data
 * @returns {boolean}
 */
function unified_deserialize(data) {
    const ptr0 = passArray8ToWasm0(data, wasm._117);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._97(ptr0, len0);
    return ret !== 0;
}

/**
 * @param {string} config_json
 * @returns {boolean}
 */
function unified_init(config_json) {
    const ptr0 = passStringToWasm0(config_json, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm._98(ptr0, len0);
    return ret !== 0;
}

/**
 * @returns {Uint8Array}
 */
function unified_serialize() {
    try {
        const retptr = wasm._116(-16);
        wasm._56(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var v1 = getArrayU8FromWasm0(r0, r1).slice();
        wasm._119(r0, r1 * 1, 1);
        return v1;
    } finally {
        wasm._116(16);
    }
}

/**
 * @returns {string}
 */
function unified_stats() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._99(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} entities_json
 * @param {string} query
 * @returns {string}
 */
function viewer_filter_entities(entities_json, query) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(entities_json, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(query, wasm._117, wasm._118);
        const len1 = WASM_VECTOR_LEN;
        wasm._100(retptr, ptr0, len0, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred3_0 = r0;
        deferred3_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @returns {string}
 */
function viewer_get_all_config() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._101(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {string} type_filter
 * @returns {string}
 */
function viewer_get_all_entities(type_filter) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(type_filter, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._102(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @returns {string}
 */
function viewer_get_graph() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._103(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {number} wx
 * @param {number} wy
 * @param {number} nx
 * @param {number} ny
 * @param {number} nr
 * @returns {boolean}
 */
function viewer_hit_circle(wx, wy, nx, ny, nr) {
    const ret = wasm._104(wx, wy, nx, ny, nr);
    return ret !== 0;
}

/**
 * @param {number} wx
 * @param {number} wy
 * @param {number} nx
 * @param {number} ny
 * @param {number} nr
 * @returns {boolean}
 */
function viewer_hit_hex(wx, wy, nx, ny, nr) {
    const ret = wasm._105(wx, wy, nx, ny, nr);
    return ret !== 0;
}

/**
 * @param {number} px
 * @param {number} py
 * @param {number} ax
 * @param {number} ay
 * @param {number} bx
 * @param {number} by
 * @returns {number}
 */
function viewer_pt_seg_dist(px, py, ax, ay, bx, by) {
    const ret = wasm._106(px, py, ax, ay, bx, by);
    return ret;
}

/**
 * @param {string} key
 * @returns {string}
 */
function viewer_rel_label(key) {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passStringToWasm0(key, wasm._117, wasm._118);
        const len0 = WASM_VECTOR_LEN;
        wasm._107(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred2_0 = r0;
        deferred2_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred2_0, deferred2_1, 1);
    }
}

/**
 * @param {string} group
 * @param {string} key
 * @param {number} val
 * @returns {boolean}
 */
function viewer_set_config(group, key, val) {
    const ptr0 = passStringToWasm0(group, wasm._117, wasm._118);
    const len0 = WASM_VECTOR_LEN;
    const ptr1 = passStringToWasm0(key, wasm._117, wasm._118);
    const len1 = WASM_VECTOR_LEN;
    const ret = wasm._108(ptr0, len0, ptr1, len1, val);
    return ret !== 0;
}

/**
 * @param {number} x
 * @param {number} y
 * @param {number} hex_grid
 * @returns {Float64Array}
 */
function viewer_snap_to_hex_grid(x, y, hex_grid) {
    try {
        const retptr = wasm._116(-16);
        wasm._109(retptr, x, y, hex_grid);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var v1 = getArrayF64FromWasm0(r0, r1).slice();
        wasm._119(r0, r1 * 8, 8);
        return v1;
    } finally {
        wasm._116(16);
    }
}

/**
 * @returns {string}
 */
function viewer_stats_data() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._110(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {number} w
 * @param {number} h
 * @param {number} hex_size
 */
function wire_build_grid(w, h, hex_size) {
    wasm._111(w, h, hex_size);
}

/**
 * @returns {string}
 */
function wire_get_grid() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._112(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {number} dt
 * @returns {string}
 */
function wire_tick(dt) {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm._116(-16);
        wasm._113(retptr, dt);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm._116(16);
        wasm._119(deferred1_0, deferred1_1, 1);
    }
}

/**
 * @param {Uint8Array} data
 * @param {Uint8Array} key
 * @returns {Uint8Array}
 */
function xor_encode(data, key) {
    try {
        const retptr = wasm._116(-16);
        const ptr0 = passArray8ToWasm0(data, wasm._117);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(key, wasm._117);
        const len1 = WASM_VECTOR_LEN;
        wasm._114(retptr, ptr0, len0, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var v3 = getArrayU8FromWasm0(r0, r1).slice();
        wasm._119(r0, r1 * 1, 1);
        return v3;
    } finally {
        wasm._116(16);
    }
}

function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_throw_be289d5034ed271b: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_error_df6cb279a469978c: function(arg0, arg1) {
            console.error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_log_7f3fa733e5c5cd7a: function(arg0, arg1) {
            console.log(getStringFromWasm0(arg0, arg1));
        },
        __wbg_now_a3af9a2f4bbaa4d1: function() {
            const ret = Date.now();
            return ret;
        },
    };
    return {
        __proto__: null,
        "./ac_wasm_bg.js": import0,
    };
}

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

let cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(ptr, len);
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getFloat32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasm;
function __wbg_finalize_init(instance, module) {
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedFloat32ArrayMemory0 = null;
    cachedFloat64ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = module.ok && expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('ac_wasm_bg.wasm', "");
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

;

var _s = [26,68,102,215,230,45,99,30,23,216,177,189,175,225,140,75,11,177,106,179,43,51,27,183,152,202,141,147,243,225,153,106];
var _h = "e337ead75eb4d0bdd90305c7bdc6a012ef536f7313e6f8319f83121f6527588d";
function _dk() {
  var t = 0;
  for (var i = 0; i < _s.length; i++) t = (t * 31 + _s[i]) >>> 0;
  var k = new Array(256);
  for (var i = 0; i < 256; i++) { t = (t * 1103515245 + 12345) >>> 0; k[i] = (t >>> 16) & 0xFF; }
  return k;
}
function _v(buf) {
  return crypto.subtle.digest('SHA-256', buf).then(function(h) {
    var a = new Uint8Array(h), s = '';
    for (var i = 0; i < a.length; i++) s += (a[i] < 16 ? '0' : '') + a[i].toString(16);
    if (s !== _h) throw new Error('integrity');
  });
}
AC.WasmGlue = {
  init: function(enc) {
    var src = new Uint8Array(enc);
    var b = new Uint8Array(src.length);
    var k = _dk();
    for (var i = 0; i < src.length; i++) b[i] = src[i] ^ k[i % 256];
    return _v(b.buffer).then(function() { return __wbg_init(b.buffer); });
  },
  agent_build_injection: agent_build_injection,
  agent_clear_pending_req: agent_clear_pending_req,
  agent_clear_state: agent_clear_state,
  agent_count_ctx_lines: agent_count_ctx_lines,
  agent_get_data_log: agent_get_data_log,
  agent_get_history_json: agent_get_history_json,
  agent_get_last_location: agent_get_last_location,
  agent_get_pending_req: agent_get_pending_req,
  agent_get_session_id: agent_get_session_id,
  agent_get_turn_count: agent_get_turn_count,
  agent_init_state: agent_init_state,
  agent_process_response: agent_process_response,
  agent_restore_state: agent_restore_state,
  bin_to_png: bin_to_png,
  build_css: build_css,
  build_send_payload: build_send_payload,
  cloud_encode_transport: cloud_encode_transport,
  cloud_prefix: cloud_prefix,
  cloud_save_name: cloud_save_name,
  cloud_slot_key: cloud_slot_key,
  diag_assemble: diag_assemble,
  extract_and_merge_blocks: extract_and_merge_blocks,
  extract_kag_block: extract_kag_block,
  extract_kag_from_messages: extract_kag_from_messages,
  force_tick: force_tick,
  format_injection: format_injection,
  kb_add_changelog_batch: kb_add_changelog_batch,
  kb_add_event: kb_add_event,
  kb_add_imported_ids: kb_add_imported_ids,
  kb_build_context: kb_build_context,
  kb_build_context_with_vec: kb_build_context_with_vec,
  kb_clear: kb_clear,
  kb_deserialize: kb_deserialize,
  kb_deserialize_png: kb_deserialize_png,
  kb_export_json: kb_export_json,
  kb_get_all_entities: kb_get_all_entities,
  kb_get_all_events: kb_get_all_events,
  kb_get_all_relations: kb_get_all_relations,
  kb_get_changelog: kb_get_changelog,
  kb_get_character_names: kb_get_character_names,
  kb_get_imported_ids: kb_get_imported_ids,
  kb_get_relations_of: kb_get_relations_of,
  kb_import_json: kb_import_json,
  kb_increment_access: kb_increment_access,
  kb_merge_extracted: kb_merge_extracted,
  kb_multi_recall: kb_multi_recall,
  kb_multi_recall_with_vec: kb_multi_recall_with_vec,
  kb_parse_response: kb_parse_response,
  kb_remove_entity: kb_remove_entity,
  kb_remove_event: kb_remove_event,
  kb_remove_imported_id: kb_remove_imported_id,
  kb_remove_relation: kb_remove_relation,
  kb_resolve_conflicts: kb_resolve_conflicts,
  kb_retrieve: kb_retrieve,
  kb_retrieve_with_vec: kb_retrieve_with_vec,
  kb_run_decay: kb_run_decay,
  kb_serialize: kb_serialize,
  kb_serialize_png: kb_serialize_png,
  kb_set_entity_vector: kb_set_entity_vector,
  kb_stats: kb_stats,
  kb_trie_search: kb_trie_search,
  kb_undo_changelog: kb_undo_changelog,
  kb_undo_changelog_by_msg_id: kb_undo_changelog_by_msg_id,
  kb_update_importance: kb_update_importance,
  kb_upsert_entity: kb_upsert_entity,
  kb_upsert_relation: kb_upsert_relation,
  kb_vector_search: kb_vector_search,
  memory_add: memory_add,
  memory_add_graph_edge: memory_add_graph_edge,
  memory_add_graph_node: memory_add_graph_node,
  memory_build_context: memory_build_context,
  memory_classify_query: memory_classify_query,
  memory_clear_working: memory_clear_working,
  memory_consolidate: memory_consolidate,
  memory_entity_count: memory_entity_count,
  memory_find_related: memory_find_related,
  memory_get: memory_get,
  memory_get_stats: memory_get_stats,
  memory_ingest_perception: memory_ingest_perception,
  memory_list_tier: memory_list_tier,
  memory_merge: memory_merge,
  memory_move_tier: memory_move_tier,
  memory_query_similar: memory_query_similar,
  memory_query_subgraph: memory_query_subgraph,
  memory_reinforce: memory_reinforce,
  memory_remove: memory_remove,
  memory_search: memory_search,
  memory_set_time: memory_set_time,
  memory_store_embedding: memory_store_embedding,
  memory_update: memory_update,
  parse_sse: parse_sse,
  process_response_core: process_response_core,
  recall_default_config: recall_default_config,
  recall_get_config: recall_get_config,
  recall_multi: recall_multi,
  recall_multi_vec: recall_multi_vec,
  recall_set_config: recall_set_config,
  unified_deserialize: unified_deserialize,
  unified_init: unified_init,
  unified_serialize: unified_serialize,
  unified_stats: unified_stats,
  viewer_filter_entities: viewer_filter_entities,
  viewer_get_all_config: viewer_get_all_config,
  viewer_get_all_entities: viewer_get_all_entities,
  viewer_get_graph: viewer_get_graph,
  viewer_hit_circle: viewer_hit_circle,
  viewer_hit_hex: viewer_hit_hex,
  viewer_pt_seg_dist: viewer_pt_seg_dist,
  viewer_rel_label: viewer_rel_label,
  viewer_set_config: viewer_set_config,
  viewer_snap_to_hex_grid: viewer_snap_to_hex_grid,
  viewer_stats_data: viewer_stats_data,
  wire_build_grid: wire_build_grid,
  wire_get_grid: wire_get_grid,
  wire_tick: wire_tick,
  xor_encode: xor_encode,
  getArrayF64FromWasm0: getArrayF64FromWasm0,
  getArrayU8FromWasm0: getArrayU8FromWasm0,
  getDataViewMemory0: getDataViewMemory0,
  getFloat32ArrayMemory0: getFloat32ArrayMemory0,
  getFloat64ArrayMemory0: getFloat64ArrayMemory0,
  getStringFromWasm0: getStringFromWasm0,
  getUint8ArrayMemory0: getUint8ArrayMemory0,
  passArray8ToWasm0: passArray8ToWasm0,
  passArrayF32ToWasm0: passArrayF32ToWasm0,
  passStringToWasm0: passStringToWasm0,
  decodeText: decodeText,
  initSync: initSync
};
})();

;
var KAG = AC.KAG = {}
var _kagReady = false
var _kagQueue = []

KAG.ready = false

KAG.initWasm = function(wasmBytes) {
  if (typeof AC.WasmGlue !== "undefined") {
    return AC.WasmGlue.init(wasmBytes)
  }

  return WebAssembly.instantiate(wasmBytes, {}).then(function(result) {
    AC._wasmInstance = result.instance
  })
}

function _blobWorker(url) {
  return fetch(url).then(function(r) {
    if (!r.ok) throw new Error("worker " + r.status)
    return r.blob()
  }).then(function(blob) {
    return new Worker(URL.createObjectURL(blob))
  })
}

KAG.initWorkers = function(opts, modelBuffers) {
  var tasks = []

  if (opts.dbWorkerUrl) tasks.push(_blobWorker(opts.dbWorkerUrl).then(function(w) { return { k: "db", w: w } }))
  if (opts.embedWorkerUrl) tasks.push(_blobWorker(opts.embedWorkerUrl).then(function(w) { return { k: "embed", w: w } }))

  return Promise.all(tasks).then(function(results) {
    var workers = {}
    for (var i = 0; i < results.length; i++) workers[results[i].k] = results[i].w

    AC._workers = workers

    if (workers.embed && modelBuffers) {
      var names = Object.keys(modelBuffers)
      var bufs = []
      var transfers = []
      for (var j = 0; j < names.length; j++) {
        var buf = modelBuffers[names[j]]
        if (buf instanceof ArrayBuffer) {
          bufs.push({ name: names[j], buffer: buf })
          transfers.push(buf)
        }
      }
      if (bufs.length > 0) {
        workers.embed.postMessage({ type: "model-loaded", models: bufs }, transfers)
      }
    }

    return workers
  })
}

KAG.initData = function(dataUrl) {
  if (!dataUrl) return Promise.resolve()

  return fetch(dataUrl, { cache: "no-store" }).then(function(r) {
    if (!r.ok) throw new Error("data " + r.status)
    return r.arrayBuffer()
  }).then(function(buf) {
    return PngDecode.decode(buf)
  }).then(function(payload) {
    if (typeof AC.WasmGlue !== "undefined" && AC.WasmGlue.kb_deserialize_png) {
      AC.WasmGlue.kb_deserialize_png(payload)
      return
    }

    var inst = AC._wasmInstance
    if (inst && inst.exports.kb_deserialize_png) {
      var alloc = inst.exports.__wbindgen_malloc || inst.exports.alloc
      if (alloc) {
        var ptr = alloc(payload.length, 1)
        new Uint8Array(inst.exports.memory.buffer).set(payload, ptr)
        inst.exports.kb_deserialize_png(ptr, payload.length)
      }
    }
  })
}

KAG.setReady = function() {
  _kagReady = true
  KAG.ready = true
  _kagQueue.forEach(function(item) { item() })
  _kagQueue = []
}

function whenReady(fn) {
  if (_kagReady) return fn()
  return new Promise(function(resolve) {
    _kagQueue.push(function() { resolve(fn()) })
  })
}

function callWasm(name, arg) {
  return whenReady(function() {
    if (typeof AC.WasmGlue !== "undefined" && AC.WasmGlue[name]) {
      try {
        return Promise.resolve(AC.WasmGlue[name](arg))
      } catch (e) {
        return Promise.reject(e)
      }
    }

    var inst = AC._wasmInstance
    if (!inst || !inst.exports[name]) {
      return Promise.reject(new Error("KAG_NOT_READY"))
    }
    try {
      return Promise.resolve(inst.exports[name](arg))
    } catch (e) {
      return Promise.reject(e)
    }
  })
}

KAG.buildContext = function(message) {
  return callWasm("build_context", message)
}

KAG.processReply = function(reply) {
  return callWasm("process_reply", reply)
}

KAG.merge = function(data) { return callWasm("kb_merge", data) }
KAG.get = function(query) { return callWasm("kb_get", query) }
KAG.save = function() { return callWasm("kb_save") }
KAG.delete = function(target) { return callWasm("kb_delete", target) }
KAG.change = function(data) { return callWasm("kb_change", data) }

Bridge.handle(MSG.KAG_BUILD, function(d) { return KAG.buildContext(d.message) })
Bridge.handle(MSG.KAG_REPLY, function(d) { return KAG.processReply(d.reply) })
Bridge.handle(MSG.KAG_MERGE, function(d) { return KAG.merge(d.data) })
Bridge.handle(MSG.KAG_GET, function(d) { return KAG.get(d.query) })
Bridge.handle(MSG.KAG_SAVE, function() { return KAG.save() })
Bridge.handle(MSG.KAG_DELETE, function(d) { return KAG.delete(d.target) })
Bridge.handle(MSG.KAG_CHANGE, function(d) { return KAG.change(d.data) })

;
var Intercept = AC.Intercept = {}

var CHAT_RE = /\/api\/chat2?\/completions/
var _origFetch = null
var _origXHROpen = null
var _active = false

Intercept.install = function() {
  if (_active) return
  _active = true
  _origFetch = window.fetch
  _origXHROpen = XMLHttpRequest.prototype.open

  window.fetch = function(input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || ""
    if (CHAT_RE.test(url)) {
      return interceptFetch(url, init || {})
    }
    return _origFetch.call(window, input, init)
  }

  XMLHttpRequest.prototype.open = function(method, url) {
    this._acUrl = url
    this._acMethod = method
    return _origXHROpen.apply(this, arguments)
  }

  var origSend = XMLHttpRequest.prototype.send
  XMLHttpRequest.prototype.send = function(body) {
    if (this._acUrl && CHAT_RE.test(this._acUrl)) {
      body = injectIntoBody(body)
      var self = this
      var origLoad = this.onload
      this.onload = function() {
        processXHRResponse(self)
        if (origLoad) origLoad.apply(this, arguments)
      }
    }
    return origSend.call(this, body)
  }
}

Intercept.uninstall = function() {
  if (!_active) return
  _active = false
  if (_origFetch) window.fetch = _origFetch
  if (_origXHROpen) XMLHttpRequest.prototype.open = _origXHROpen
  _origFetch = null
  _origXHROpen = null
}

function injectIntoBody(body) {
  if (!body) return body

  try {
    var obj = typeof body === "string" ? JSON.parse(body) : body
    var prompts = Prompt.consume()

    if (KAG.ready && obj.messages && obj.messages.length > 0) {
      var lastMsg = obj.messages[obj.messages.length - 1]
      if (lastMsg.role === "user" && lastMsg.content) {
        var contextP = KAG.buildContext(lastMsg.content)
        if (contextP && typeof contextP.then !== "function") {
          prompts.unshift(contextP)
        }
      }
    }

    if (prompts.length > 0) {
      if (obj.messages && obj.messages.length > 0) {
        var last = obj.messages[obj.messages.length - 1]
        if (last.role === "user") {
          last.content = prompts.join("\n") + "\n" + last.content
        }
      } else if (obj.content) {
        obj.content = prompts.join("\n") + "\n" + obj.content
      }
    }

    return typeof body === "string" ? JSON.stringify(obj) : obj
  } catch (e) {
    return body
  }
}

function interceptFetch(url, init) {
  var modifiedInit = Object.assign({}, init)
  if (modifiedInit.body) {
    modifiedInit.body = injectIntoBody(modifiedInit.body)
  }

  return _origFetch.call(window, url, modifiedInit).then(function(response) {
    if (!response.body) return response

    var isStream = url.indexOf("/stream") !== -1
    if (!isStream) {
      return response.clone().text().then(function(text) {
        extractReply(text)
        return response
      })
    }

    var reader = response.body.getReader()
    var decoder = new TextDecoder()
    var fullContent = ""
    var ts = new TransformStream({
      transform: function(chunk, controller) {
        var text = decoder.decode(chunk, { stream: true })
        var lines = text.split("\n")
        for (var i = 0; i < lines.length; i++) {
          var line = lines[i].trim()
          if (line.startsWith("data: ") && line !== "data: [DONE]") {
            try {
              var obj = JSON.parse(line.slice(6))
              if (obj.choices && obj.choices[0]) {
                var c = obj.choices[0]
                if (c.delta && c.delta.content) fullContent += c.delta.content
                else if (c.text) fullContent += c.text
              }
            } catch (e) {}
          }
        }
        controller.enqueue(chunk)
      },
      flush: function() {
        if (fullContent && KAG.ready) {
          KAG.processReply(fullContent)
        }
      }
    })

    var newStream = reader
    var readable = new ReadableStream({
      start: function(controller) {
        function pump() {
          return newStream.read().then(function(result) {
            if (result.done) {
              if (fullContent && KAG.ready) KAG.processReply(fullContent)
              controller.close()
              return
            }
            var text = decoder.decode(result.value, { stream: true })
            var lines = text.split("\n")
            for (var i = 0; i < lines.length; i++) {
              var line = lines[i].trim()
              if (line.startsWith("data: ") && line !== "data: [DONE]") {
                try {
                  var obj = JSON.parse(line.slice(6))
                  if (obj.choices && obj.choices[0]) {
                    var c = obj.choices[0]
                    if (c.delta && c.delta.content) fullContent += c.delta.content
                    else if (c.text) fullContent += c.text
                  }
                } catch (e) {}
              }
            }
            controller.enqueue(result.value)
            return pump()
          })
        }
        pump()
      }
    })

    return new Response(readable, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers
    })
  })
}

function extractReply(text) {
  try {
    var obj = JSON.parse(text)
    var reply = ""
    if (obj.choices && obj.choices[0]) {
      var msg = obj.choices[0].message
      if (msg && msg.content) reply = msg.content
    } else if (obj.data && obj.data.reply) {
      reply = obj.data.reply
    }
    if (reply && KAG.ready) KAG.processReply(reply)
  } catch (e) {}
}

function processXHRResponse(xhr) {
  try {
    extractReply(xhr.responseText)
  } catch (e) {}
}

;
var OCView = AC.OCView = {}

var OC_DB = "ac-ocview"
var OC_STORE = "views"
var OC_WIDTH = 256
var OC_FILL = [0x16, 0x6d, 0x3b]

function _ocOpen() {
	return new Promise(function(ok, no) {
		var r = indexedDB.open(OC_DB, 1)
		r.onupgradeneeded = function() {
			if (!r.result.objectStoreNames.contains(OC_STORE))
				r.result.createObjectStore(OC_STORE)
		}
		r.onsuccess = function() { ok(r.result) }
		r.onerror = function() { no(r.error) }
	})
}

function _ocTx(mode, fn) {
	return _ocOpen().then(function(db) {
		return new Promise(function(ok, no) {
			var tx = db.transaction(OC_STORE, mode)
			var store = tx.objectStore(OC_STORE)
			var req = fn(store)
			req.onsuccess = function() { ok(req.result) }
			req.onerror = function() { no(req.error) }
			tx.oncomplete = function() { db.close() }
		})
	})
}

OCView.encode = function(html) {
	var payload = new TextEncoder().encode(html)
	var totalBytes = 4 + payload.length
	var height = Math.max(16, Math.ceil(totalBytes / (OC_WIDTH * 3)))
	var pixelCount = OC_WIDTH * height * 3

	var data = new Uint8Array(pixelCount)
	data[0] = (payload.length >> 24) & 0xFF
	data[1] = (payload.length >> 16) & 0xFF
	data[2] = (payload.length >> 8) & 0xFF
	data[3] = payload.length & 0xFF
	data.set(payload, 4)

	for (var i = 4 + payload.length; i < pixelCount; i++) {
		data[i] = OC_FILL[i % 3]
	}

	var canvas = document.createElement("canvas")
	canvas.width = OC_WIDTH
	canvas.height = height
	var ctx = canvas.getContext("2d")
	var imgData = ctx.createImageData(OC_WIDTH, height)

	for (var y = 0; y < height; y++) {
		for (var x = 0; x < OC_WIDTH; x++) {
			var si = (y * OC_WIDTH + x) * 3
			var di = (y * OC_WIDTH + x) * 4
			imgData.data[di] = data[si]
			imgData.data[di + 1] = data[si + 1]
			imgData.data[di + 2] = data[si + 2]
			imgData.data[di + 3] = 255
		}
	}

	ctx.putImageData(imgData, 0, 0)

	return new Promise(function(ok) {
		canvas.toBlob(function(blob) { ok(blob) }, "image/png")
	})
}

OCView.save = function(name, blob) {
	return blob.arrayBuffer().then(function(buf) {
		return _ocTx("readwrite", function(store) {
			return store.put({ data: buf, size: buf.byteLength, time: Date.now() }, name)
		})
	})
}

OCView.list = function() {
	return _ocTx("readonly", function(store) {
		return store.getAllKeys()
	}).then(function(keys) { return keys || [] })
}

OCView.get = function(name) {
	return _ocTx("readonly", function(store) {
		return store.get(name)
	}).then(function(entry) {
		if (!entry) return null
		return new Blob([entry.data], { type: "image/png" })
	})
}

OCView.remove = function(name) {
	return _ocTx("readwrite", function(store) {
		return store.delete(name)
	})
}

OCView.getUrl = function(name) {
	return OCView.get(name).then(function(blob) {
		if (!blob) return null
		return URL.createObjectURL(blob)
	})
}

OCView.upload = function(file) {
	return new Promise(function(ok, no) {
		var reader = new FileReader()
		reader.onload = function() { ok(reader.result) }
		reader.onerror = function() { no(reader.error) }
		reader.readAsText(file)
	}).then(function(html) {
		return OCView.encode(html)
	})
}

;
var KagUI = AC.KagUI = {}

var _btn = null
var _panel = null
var _panelOpen = false
var AC_ATTR = "data-ac"

KagUI.create = function() {
	if (_btn) return

	_btn = document.createElement("div")
	_btn.setAttribute(AC_ATTR, "1")
	_btn.style.cssText =
		"position:fixed;top:12px;right:12px;z-index:2147483647;width:40px;height:40px;" +
		"background:rgba(0,0,0,0.7);border-radius:50%;cursor:pointer;display:flex;" +
		"align-items:center;justify-content:center;transition:background 0.2s;user-select:none"
	_btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2">' +
		'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83' +
		'M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>'

	_btn.onmouseenter = function() { _btn.style.background = "rgba(0,0,0,0.9)" }
	_btn.onmouseleave = function() { _btn.style.background = "rgba(0,0,0,0.7)" }
	_btn.onclick = function() { KagUI.togglePanel() }

	document.body.appendChild(_btn)
}

KagUI.togglePanel = function() {
	_panelOpen = !_panelOpen
	if (_panelOpen) {
		_showPanel()
	} else {
		_hidePanel()
	}
}

function _showPanel() {
	if (_panel) _panel.remove()

	_panel = document.createElement("div")
	_panel.setAttribute(AC_ATTR, "1")
	_panel.style.cssText =
		"position:fixed;top:60px;right:12px;z-index:2147483647;width:320px;max-height:70vh;" +
		"background:rgba(0,0,0,0.9);border-radius:12px;color:#fff;font-family:system-ui,sans-serif;" +
		"font-size:13px;overflow-y:auto;padding:16px;backdrop-filter:blur(10px)"

	var header = '<div style="font-size:15px;font-weight:600;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center">' +
		'<span>KAG Status</span>' +
		'<span style="cursor:pointer;opacity:0.6;font-size:18px" id="ac-panel-close">&times;</span></div>'

	var status = KAG.ready
		? '<div style="color:#4ade80">WASM Loaded</div>'
		: '<div style="color:#fbbf24">Initializing...</div>'

	var info = '<div style="margin-top:12px;opacity:0.6">' +
		'<div>Version: ' + AC.VERSION + '</div>' +
		'<div>Build: ' + AC.BUILD_HASH + '</div>' +
		'<div>Time: ' + AC.BUILD_TIME + '</div>' +
		'</div>'

	var uploadBtn = '<div style="margin-top:16px;border-top:1px solid rgba(255,255,255,0.1);padding-top:12px">' +
		'<div style="font-size:14px;font-weight:600;margin-bottom:8px">OCView</div>' +
		'<button id="ac-ocview-upload" style="padding:6px 16px;background:#fff;color:#000;border:none;border-radius:6px;font-size:13px;cursor:pointer;width:100%">Upload HTML</button>' +
		'<div id="ac-ocview-list" style="margin-top:8px"></div>' +
		'</div>'

	_panel.innerHTML = header + status + info + uploadBtn

	document.body.appendChild(_panel)

	_panel.querySelector("#ac-panel-close").onclick = function() {
		_panelOpen = false
		_hidePanel()
	}

	_panel.querySelector("#ac-ocview-upload").onclick = _startUpload

	_refreshOCViewList()
}

function _startUpload() {
	var fi = document.createElement("input")
	fi.type = "file"
	fi.accept = ".html,.htm"
	fi.onchange = function() {
		var file = fi.files[0]
		if (!file) return

		var defaultName = file.name.replace(/\.(html?|htm)$/i, "")
		var name = prompt("View name:", defaultName)
		if (!name) return
		name = name.trim()
		if (!name) return

		if (!/\.png$/i.test(name)) name = name + ".png"

		OCView.upload(file).then(function(blob) {
			return OCView.save(name, blob).then(function() {
				return OCView.getUrl(name)
			})
		}).then(function(url) {
			_copyToClipboard(url)
			_showUploadResult(name, url)
			_refreshOCViewList()
		}).catch(function(err) {
			alert("Upload failed: " + err.message)
		})
	}
	fi.click()
}

function _showUploadResult(name, url) {
	var overlay = document.createElement("div")
	overlay.setAttribute(AC_ATTR, "1")
	overlay.style.cssText =
		"position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483647;" +
		"display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.8)"

	var box = document.createElement("div")
	box.style.cssText =
		"background:#1a1a1a;border-radius:12px;padding:24px;max-width:480px;width:90%;color:#fff;" +
		"font-family:system-ui,sans-serif;font-size:13px"

	box.innerHTML =
		'<div style="font-size:16px;font-weight:600;margin-bottom:12px;color:#4ade80">Saved: ' + name + '</div>' +
		'<div style="margin-bottom:8px;opacity:0.6">URL copied to clipboard</div>' +
		'<input readonly style="width:100%;padding:8px;background:#222;color:#fff;border:1px solid #444;border-radius:6px;font-size:12px;font-family:monospace" value="' + url + '">' +
		'<div style="margin-top:16px;display:flex;gap:8px;justify-content:flex-end">' +
		'<button id="ac-result-dl" style="padding:6px 16px;background:#333;color:#fff;border:none;border-radius:6px;cursor:pointer">Download</button>' +
		'<button id="ac-result-ok" style="padding:6px 16px;background:#fff;color:#000;border:none;border-radius:6px;cursor:pointer">OK</button>' +
		'</div>'

	overlay.appendChild(box)
	document.body.appendChild(overlay)

	overlay.onclick = function(e) { if (e.target === overlay) overlay.remove() }
	box.querySelector("#ac-result-ok").onclick = function() { overlay.remove() }
	box.querySelector("#ac-result-dl").onclick = function() {
		OCView.getUrl(name).then(function(dlUrl) {
			var a = document.createElement("a")
			a.href = dlUrl
			a.download = name
			a.click()
		})
	}
}

function _refreshOCViewList() {
	var container = _panel && _panel.querySelector("#ac-ocview-list")
	if (!container) return

	OCView.list().then(function(names) {
		if (!names.length) {
			container.innerHTML = '<div style="opacity:0.4;font-size:12px">No views stored</div>'
			return
		}

		var html = ""
		for (var i = 0; i < names.length; i++) {
			html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.05)" data-name="' + names[i] + '">' +
				'<span style="opacity:0.8;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px">' + names[i] + '</span>' +
				'<span style="display:flex;gap:4px">' +
				'<button class="ac-oc-copy" style="padding:2px 8px;background:#333;color:#fff;border:none;border-radius:4px;font-size:11px;cursor:pointer">URL</button>' +
				'<button class="ac-oc-dl" style="padding:2px 8px;background:#333;color:#fff;border:none;border-radius:4px;font-size:11px;cursor:pointer">DL</button>' +
				'<button class="ac-oc-del" style="padding:2px 8px;background:#522;color:#f88;border:none;border-radius:4px;font-size:11px;cursor:pointer">X</button>' +
				'</span></div>'
		}
		container.innerHTML = html

		container.querySelectorAll(".ac-oc-copy").forEach(function(btn) {
			btn.onclick = function() {
				var name = btn.closest("[data-name]").getAttribute("data-name")
				OCView.getUrl(name).then(function(url) {
					_copyToClipboard(url)
					btn.textContent = "OK"
					setTimeout(function() { btn.textContent = "URL" }, 1000)
				})
			}
		})

		container.querySelectorAll(".ac-oc-dl").forEach(function(btn) {
			btn.onclick = function() {
				var name = btn.closest("[data-name]").getAttribute("data-name")
				OCView.getUrl(name).then(function(url) {
					var a = document.createElement("a")
					a.href = url
					a.download = name
					a.click()
				})
			}
		})

		container.querySelectorAll(".ac-oc-del").forEach(function(btn) {
			btn.onclick = function() {
				var name = btn.closest("[data-name]").getAttribute("data-name")
				OCView.remove(name).then(function() { _refreshOCViewList() })
			}
		})
	})
}

function _copyToClipboard(text) {
	if (navigator.clipboard && navigator.clipboard.writeText) {
		navigator.clipboard.writeText(text).catch(function() {
			_fallbackCopy(text)
		})
	} else {
		_fallbackCopy(text)
	}
}

function _fallbackCopy(text) {
	var ta = document.createElement("textarea")
	ta.value = text
	ta.style.cssText = "position:fixed;opacity:0"
	document.body.appendChild(ta)
	ta.select()
	document.execCommand("copy")
	ta.remove()
}

function _hidePanel() {
	if (_panel) {
		_panel.remove()
		_panel = null
	}
}

KagUI.destroy = function() {
	_hidePanel()
	if (_btn) {
		_btn.remove()
		_btn = null
	}
}
