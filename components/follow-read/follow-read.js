var a = function(a) {
    return a && "undefined" != typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a
};
var __TENCENT_CHAOS_VM = function() {
    var b = function b(c, d, e) {
        var a = [],
            f = 0;
        while ((f++) < d) {
            a.push(c += e)
        }
        return a
    };
    var d = function d(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""),
            j = f.length,
            b, a, c = 0,
            e = 0,
            g = [];
        for (; e < j; e++) {
            a = h[f.charCodeAt(e)];
            ~a && (b = c % 4 ? 64 * b + a : a, (c++) % 4) ? g.push(255 & b >> (-2 * c & 6)) : 0
        }
        return g
    };
    var e = function e(a) {
        return a >> 1 ^ -(1 & a)
    };
    var c = function c(i) {
        var f = [];
        var g = new Int8Array(d(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var b = 127 & a;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 7;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 14;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 21;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= a << 28;
            f.push(e(b))
        }
        return f
    };
    var f = [];
    var g;
    var h = b(0, 43, 0).concat([62, 0, 62, 0, 63]).concat(b(51, 10, 1)).concat(b(0, 8, 0)).concat(b(0, 25, 1)).concat([0, 0, 0, 0, 63, 0]).concat(b(25, 26, 1));
    var i = c;
    return function h(c, d) {
        var j = i(c);
        var e, b;
        var b = function(c, d, e, h, i) {
            return function s() {
                var l = [e, h, d, this, arguments, s, j, 0];
                var m = void 0;
                var k = c;
                var p = [];
                var r, n, o, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                                case 0:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 1:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 2:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = {};
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 3:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 4:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 5:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 6:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 7:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 8:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 9:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 10:
                                    p.push(k + j[++k]);
                                    break;
                                case 11:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 12:
                                    throw l[j[++k]];
                                    break;
                                case 13:
                                    l[j[++k]] = l[j[++k]] <= j[++k];
                                    break;
                                case 14:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                    break;
                                case 15:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 16:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 17:
                                    l[j[++k]] = "";
                                    break;
                                case 18:
                                    p.pop();
                                    break;
                                case 19:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 20:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 21:
                                    l[j[++k]] = l[j[++k]] < j[++k];
                                    break;
                                case 22:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 23:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 24:
                                    l[j[++k]] = null;
                                    break;
                                case 25:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 26:
                                    l[j[++k]] = l[j[++k]] + j[++k];
                                    break;
                                case 27:
                                    l[j[++k]] = {};
                                    break;
                                case 28:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 29:
                                    l[j[++k]] = {};
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 30:
                                    l[j[++k]] = -l[j[++k]];
                                    break;
                                case 31:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 32:
                                    l[j[++k]] = m;
                                    break;
                                case 33:
                                    n = [];
                                    for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                    l[j[++k]] = b(k + j[++k], n, e, h, i);
                                    try {
                                        Object.defineProperty(l[j[k - 1]], "length", {
                                            value: j[++k],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (u) {}
                                    break;
                                case 34:
                                    l[j[++k]] = l[j[++k]] > j[++k];
                                    break;
                                case 35:
                                    l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                    break;
                                case 36:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break;
                                case 37:
                                    return l[j[++k]];
                                    break;
                                case 38:
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 39:
                                    l[j[++k]] = l[j[++k]].call(m);
                                    break;
                                case 40:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 41:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                    break;
                                case 42:
                                    l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                    break;
                                case 43:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 44:
                                    l[j[++k]] = m;
                                    return l[j[++k]];
                                    break;
                                case 45:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 46:
                                    l[j[++k]] = l[j[++k]] - l[j[++k]];
                                    break;
                                case 47:
                                    l[j[++k]] = j[++k] - l[j[++k]];
                                    break;
                                case 48:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    k += j[++k];
                                    break;
                                case 49:
                                    l[j[++k]] = j[++k];
                                    break;
                                case 50:
                                    l[j[++k]] = r;
                                    break;
                                case 51:
                                    n = [];
                                    for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                    l[j[++k]] = l[j[++k]].apply(l[j[++k]], n);
                                    break;
                                case 52:
                                    l[j[++k]] = l[j[++k]] >= j[++k];
                                    break;
                                case 53:
                                    k += j[++k];
                                    break;
                                case 54:
                                    l[j[++k]] = "";
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break
                            }
                        }
                    } catch (q) {
                        if (p.length > 0) {
                            g = k;
                            f = []
                        }
                        r = q;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(q, l, f) : q
                        }
                        k = p.pop();
                        f.pop()
                    }
                }
            }
        };
        return d ? e : b
    }
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b)
    }
    return b instanceof a
}
__TENCENT_CHAOS_VM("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", false)(12134, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require
    },
    set require(_require) {
        require = _require
    },
    get Component() {
        return "undefined" == typeof Component ? void 0 : Component
    },
    set Component(_Component) {
        Component = _Component
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date
    },
    set Date(_Date) {
        Date = _Date
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error
    },
    set Error(_Error) {
        Error = _Error
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise
    },
    set Promise(_Promise) {
        Promise = _Promise
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
    }
}, ["require", "createSpeechRecognizer", "scoreSpeech", "ensureRecordAuth", "Component", "Boolean", "type", "value", "readerMode", "wordMode", "String", "sentenceTranslation", "hasReference", "Number", "playbackRate", "recordOnly", "recordKey", "padCompact", "sentenceRaw", "sentenceTarget", "targetWord", null, "itemKey", "showHint", "compact", "micOnly", "hideTrigger", "inline", "hideTarget", "passScore", "properties", "referenceRates", "referenceRateIndex", "recorderReady", "panelVisible", "pressRecording", "panelStatus", "panelMessage", "result", "recognizedText", "userRecordPath", "userRecords", "bestScore", "currentReplayPath", "replayingUserAudio", "inlinePassed", "data", .5, .75, 1.25, 1.5, "indexOf", "setData", void 0, "cancelRecording", "loadRecordHistory", "itemKey, sentenceRaw, sentenceTarget, targetWord, recordOnly, recordKey", "observers", "taskId", "componentDetached", "ensureRecognizer", "initReplayAudio", "attached", "replayAudio", "destroy", "detached", "lifetimes", "includes", "referenceBusy", "stopReplayAudio", "triggerEvent", "playReference", "detail", "changeReferenceRate", "onPressRecordEnd", "onPressRecordStart", "toggleRecord", "wx", "createInnerAudioContext", "onEnded", "onStop", "onError", "showToast", "title", "icon", "stop", "tempFilePath", "voiceFile", "filePath", "audioPath", "resultFilePath", "find", "extractRecordPath", "concat", "encodeURIComponent", "toLowerCase", "replace", "RegExp", "getRecordStorageKey", "Date", "now", "getHours", "padStart", "getMinutes", "getMonth", "getDate", "formatTime", "Array", "isArray", "filter", "path", "slice", "map", "createdAt", "timeLabel", "score", "label", "normalizeRecordList", "length", "getStorageSync", "readBestScore", "isFinite", "Math", "max", "apply", "setStorageSync", "saveBestScore", "Error", "saveRecordHistory", "Promise", "getFileSystemManager", "saveFile", "savedFilePath", "success", "fail", "persistRecordPath", "removeSavedFile", "mark", "wrap", "prev", "next", "sent", "isTaskCurrent", "abrupt", "storageKey", "catch", "some", "forEach", "addRecordHistory", "recognizer", "readOnce", "isReady", "stopRead", "id", "held", "started", "activeTask", "beginTask", "holdStopTimer", "clearTimeout", "message", "openPanel", "closePanel", "finishRecordError", "pressStartAt", "duration", "lang", "stopRequested", "onStart", "then", "targetSentence", "text", "raw", "overall", "level", "status", "finally", "error", "setTimeout", "onPressRecordCancel", "replayRecordPath", "replayMyAudio", "currentTarget", "dataset", "replayRecord", "src", "play", "noop", "methods"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG components/follow-read/follow-read.js:";
    var g = f + d[0] + "]";
    var e = c.stack.split("\n");
    if (c.message.indexOf(g) < 0 && c.message.indexOf(f) >= 0) {
        for (var b = 0; b < d.length; b++) e.splice(b + 1, 0, "    throw again (guess)" + f + d[b] + "]")
    } else {
        if (c.message.indexOf(g) < 0) {
            c.message += g;
            e[0] += g
        }
        for (var b = 0; b < d.length; b++)
            if (e[b + 1].indexOf(f) < 0) e[b + 1] += f + d[b] + "]"
    }
    c.stack = e.join("\n");
    return c
})();
