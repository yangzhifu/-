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
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 1:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 2:
                                    l[j[++k]] = l[j[++k]] - l[j[++k]];
                                    break;
                                case 3:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 4:
                                    l[j[++k]] = l[j[++k]] % l[j[++k]];
                                    break;
                                case 5:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 6:
                                    return l[j[++k]];
                                    break;
                                case 7:
                                    l[j[++k]] = r;
                                    break;
                                case 8:
                                    l[j[++k]] = j[++k];
                                    break;
                                case 9:
                                    k += j[++k];
                                    break;
                                case 10:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break;
                                case 11:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 12:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 13:
                                    l[j[++k]] = m;
                                    break;
                                case 14:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 15:
                                    l[j[++k]] = l[j[++k]] > j[++k];
                                    break;
                                case 16:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 17:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 18:
                                    throw l[j[++k]];
                                    break;
                                case 19:
                                    l[j[++k]] = l[j[++k]] + j[++k];
                                    break;
                                case 20:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 21:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 22:
                                    l[j[++k]] = {};
                                    break;
                                case 23:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                    break;
                                case 24:
                                    l[j[++k]] = l[j[++k]].call(m);
                                    break;
                                case 25:
                                    p.pop();
                                    break;
                                case 26:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 27:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 28:
                                    l[j[++k]] = -l[j[++k]];
                                    break;
                                case 29:
                                    l[j[++k]] = l[j[++k]] === j[++k];
                                    break;
                                case 30:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 31:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 32:
                                    l[j[++k]] = l[j[++k]] < j[++k];
                                    break;
                                case 33:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 34:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 35:
                                    l[j[++k]] = "";
                                    break;
                                case 36:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 37:
                                    n = [];
                                    for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                    l[j[++k]] = l[j[++k]].apply(l[j[++k]], n);
                                    break;
                                case 38:
                                    l[j[++k]] = null;
                                    break;
                                case 39:
                                    l[j[++k]] = l[j[++k]] / l[j[++k]];
                                    break;
                                case 40:
                                    p.push(k + j[++k]);
                                    break;
                                case 41:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 42:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    l[j[++k]] = m;
                                    return l[j[++k]];
                                    break;
                                case 43:
                                    l[j[++k]] = l[j[++k]] * l[j[++k]];
                                    break;
                                case 44:
                                    l[j[++k]] = l[j[++k]] - j[++k];
                                    break;
                                case 45:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 46:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 47:
                                    l[j[++k]] = !l[j[++k]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 48:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 49:
                                    l[j[++k]] = ++l[j[++k]];
                                    break;
                                case 50:
                                    l[j[++k]] = {};
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 51:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 52:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 53:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 54:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 55:
                                    l[j[++k]] = l[j[++k]] + l[j[++k]];
                                    break;
                                case 56:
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
                                case 57:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 58:
                                    l[j[++k]] = l[j[++k]] <= l[j[++k]];
                                    break;
                                case 59:
                                    l[j[++k]] = l[j[++k]] < l[j[++k]];
                                    break;
                                case 60:
                                    l[j[++k]] = l[j[++k]] - 0;
                                    break;
                                case 61:
                                    l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                    break;
                                case 62:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                    break;
                                case 63:
                                    l[j[++k]] = l[j[++k]] >= l[j[++k]];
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
__TENCENT_CHAOS_VM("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", false)(17187, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require
    },
    set require(_require) {
        require = _require
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page
    },
    set Page(_Page) {
        Page = _Page
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp
    },
    set getApp(_getApp) {
        getApp = _getApp
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object
    },
    set Object(_Object) {
        Object = _Object
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error
    },
    set Error(_Error) {
        Error = _Error
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    }
}, ["require", "decorateExamples", "exampleMethods", "hideWord", "hidePhonetic", "hideMeaning", "hideImage", "hideExampleChinese", "hideExampleEnglish", "Page", "title", "words", "info", "current", null, "currentWord", "isLoading", "loadError", "word_mode", "legacyCount", "isFavorite", "playMode", "autoPlaying", "playing", "readingWhole", "imageFailed", "followScore", "segments", "letters", "ipaLetters", "ipaChunks", "hasPlayableIpa", "activePosition", "phonicsLoading", "phonicsError", "canBlend", "blending", "hasWordReference", "wordUnits", "ipaUnits", "wordSize", "playModeOptions", "wordStripScrollLeft", "examples", "examplesPrepared", "playingExampleId", "followExample", "followExampleIndex", "data", "options", "_ticket", "_phonicsTicket", "_queue", "_exampleWx", "wx", "_exampleApp", "getApp", "innerAudioContext", "createInnerAudioContext", "onEnded", "_hidden", "_gone", "length", "playNextRecording", "setData", "highlight", "_entryReading", "finished", "continueEntryReading", "_timer", "setTimeout", "setCurrent", "playAudio", void 0, "onError", "stopAutoPlay", "showToast", "icon", "getStorageSync", "Object", "keys", "word", "loadWords", "onLoad", "mark", "wrap", "prev", "next", "Array", "isArray", "getFavorites", "getUnit", "book_id", "unitId", "sent", "abrupt", "Math", "min", "max", "floor", "Number", "wordIndex", "playEntryReading", "catch", "message", "stop", "retry", "_favoriteTouch", "onFavoriteTouchCancel", "closeWordFollow", "closeExampleFollow", "stopAudio", "_detail", "_ipaRanges", "examples_prepared", "sound", "from", "reduce", "RegExp", "test", .4, .72, .75, "phonetic", "some", "id", "centerCurrentWord", "loadPhonics", "createSelectorQuery", "_centerTicket", "in", "select", "boundingClientRect", "concat", "scrollOffset", "exec", "width", "scrollLeft", "left", "isFinite", "abs", .5, "onReady", "onResize", "_cardTouch", "_suppressCardTap", "touches", "onCardTouchCancel", "clientX", "x", "clientY", "y", "identifier", "onCardTouchStart", "onCardTouchMove", "changedTouches", "find", 1.3, "gotoNext", "gotoPrev", "onCardTouchEnd", "playCardWord", "unit_id", "group_id", "getWord", "word_id", "Error", "slice", "sort", "position", "map", "tone", "audio", "url", "every", "String", "ipa", "replace", "indexOf", "push", "start", "end", "wholeRecording", "spans", "text", "index", "active", "forEach", "playable", "started", "shift", "src", "play", "currentTarget", "dataset", "_manualSegmentNext", "playSegment", "playBlend", "isInteger", "selectWord", "playCurrent", "playAndDecide", "practice", "stopExampleAudio", "clearTimeout", "detail", "value", "includes", "setStorageSync", "changePlayMode", "type", "prototype", "hasOwnProperty", "call", "toggleHide", "_favoriteTapHandled", "wordId", "onFavoriteTouchStart", "hypot", "onFavoriteTouchMove", "collectWords", "onFavoriteTouchEnd", "toggleFavorite", "navigateTo", "openPhonics", "selectBook", "imageError", "selectComponent", "_wordFollowOpen", "openPanel", "openFollowRead", "playFollowWord", "closePanel", "onWordFollowClosed", "english", "trim", "_exampleFollowTicket", "openExampleFollow", "point_id", "playExample", "playFollowExample", "onFollowPanelOpen", "status", "itemKey", "result", "overall", "onFollowResult", "onShow", "onHide", "destroy", "exampleAudioContext", "onUnload", "path", "onShareAppMessage"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lesson/pages/wordcard/index.js:";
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
