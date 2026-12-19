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
                var o = void 0;
                var k = c;
                var p = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                                case 0:
                                    throw l[j[++k]];
                                    break;
                                case 1:
                                    l[j[++k]] = l[j[++k]] <= j[++k];
                                    break;
                                case 2:
                                    l[j[++k]] = l[j[++k]] + j[++k];
                                    break;
                                case 3:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 4:
                                    l[j[++k]] = l[j[++k]] > l[j[++k]];
                                    break;
                                case 5:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 6:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 7:
                                    l[j[++k]] = l[j[++k]] - 0;
                                    break;
                                case 8:
                                    l[j[++k]] = ++l[j[++k]];
                                    break;
                                case 9:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 10:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 11:
                                    l[j[++k]] = null;
                                    break;
                                case 12:
                                    p.push(k + j[++k]);
                                    break;
                                case 13:
                                    l[j[++k]] = !l[j[++k]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 14:
                                    l[j[++k]] = l[j[++k]] * l[j[++k]];
                                    break;
                                case 15:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 16:
                                    l[j[++k]] = l[j[++k]] + l[j[++k]];
                                    break;
                                case 17:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 18:
                                    l[j[++k]] = -l[j[++k]];
                                    break;
                                case 19:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 20:
                                    l[j[++k]] = j[++k];
                                    break;
                                case 21:
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 22:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 23:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = !l[j[++k]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 24:
                                    l[j[++k]] = l[j[++k]] <= l[j[++k]];
                                    break;
                                case 25:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 26:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 27:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 28:
                                    l[j[++k]] = {};
                                    break;
                                case 29:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 30:
                                    return l[j[++k]];
                                    break;
                                case 31:
                                    l[j[++k]] = l[j[++k]] % l[j[++k]];
                                    break;
                                case 32:
                                    l[j[++k]] = l[j[++k]] - l[j[++k]];
                                    break;
                                case 33:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                    break;
                                case 34:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 35:
                                    m = [];
                                    for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                    l[j[++k]] = l[j[++k]].apply(l[j[++k]], m);
                                    break;
                                case 36:
                                    l[j[++k]] = "";
                                    break;
                                case 37:
                                    m = [];
                                    for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                    l[j[++k]] = b(k + j[++k], m, e, h, i);
                                    try {
                                        Object.defineProperty(l[j[k - 1]], "length", {
                                            value: j[++k],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (u) {}
                                    break;
                                case 38:
                                    l[j[++k]] = Array(j[++k]);
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 39:
                                    k += j[++k];
                                    break;
                                case 40:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break;
                                case 41:
                                    l[j[++k]] = o;
                                    return l[j[++k]];
                                    break;
                                case 42:
                                    p.pop();
                                    break;
                                case 43:
                                    l[j[++k]] = l[j[++k]] - j[++k];
                                    break;
                                case 44:
                                    l[j[++k]] = l[j[++k]] < l[j[++k]];
                                    break;
                                case 45:
                                    l[j[++k]] = l[j[++k]] < j[++k];
                                    break;
                                case 46:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 47:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 48:
                                    l[j[++k]] = l[j[++k]] >= j[++k];
                                    break;
                                case 49:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 50:
                                    l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                    break;
                                case 51:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 52:
                                    l[j[++k]] = l[j[++k]].call(o);
                                    break;
                                case 53:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                    break;
                                case 54:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 55:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 56:
                                    l[j[++k]] = r;
                                    break;
                                case 57:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 58:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 59:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 60:
                                    l[j[++k]] = l[j[++k]] > j[++k];
                                    break;
                                case 61:
                                    l[j[++k]] = Array(j[++k]);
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
__TENCENT_CHAOS_VM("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", false)(2196, [], {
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
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object
    },
    set Object(_Object) {
        Object = _Object
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
    },
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent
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
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error
    },
    set Error(_Error) {
        Error = _Error
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent
    },
    get getCurrentPages() {
        return "undefined" == typeof getCurrentPages ? void 0 : getCurrentPages
    },
    set getCurrentPages(_getCurrentPages) {
        getCurrentPages = _getCurrentPages
    }
}, ["Array", "from", "word", "map", "text", "position", "color", "active", void 0, "String", "phonetic", "forEach", "spans", "start", "Object", "assign", "end", "ipa", "replace", "RegExp", "indexOf", "slice", "length", "wordLetters", "phoneticLetters", "require", "createAudioSession", "getCachedWordCardCollection", "getFilterTitle", "getPronunciationUrl", "requestWordCardInfo", "Page", "blending", "segments", "phonicsLoading", "phonicsError", "activeSegment", "loading", "title", "activeType", "activeLevel", "currentId", "currentIndex", "list", null, "currentItem", "showBack", "showMeaningHint", "showImage", "earMode", "playingWord", "currentFollowScore", "followScores", "followPanelActive", "data", "mark", "wrap", "prev", "next", "decodeURIComponent", "type", "Number", "level", "id", "setData", "initAudio", "loadCards", "stop", "onLoad", "sent", "findIndex", "syncCurrentItem", "catch", "wx", "showToast", "icon", "finish", "stopAudio", "autoPlayCurrentWord", "loadPhonics", "setNavigationBarTitle", "_gone", "abrupt", "_hidden", "_reloadPhonics", "phonics_id", "_phonicsTicket", "getWord", "trim", "toLowerCase", "Error", "filter", "isInteger", "join", "audio", "find", "test", "url", "audioURL", "retryPhonics", "currentTarget", "dataset", "_segmentSession", "markReady", "onEnded", "onError", "onPlay", "obeyMuteSwitch", "src", "play", "playSegment", "sort", "some", "playCurrentWord", "playBlend", "createInnerAudioContext", "replayCurrentWord", "onStop", "pronunciationUrl", "getCurrentAudioUrl", "toggleEarMode", "selectComponent", "openPanel", "openFollowRead", "prevCard", "nextCard", "Math", "floor", "random", "randomCard", "flipCard", "toggleMeaningHint", "toggleImage", "onFollowPanelOpen", "onFollowPanelClose", "detail", "status", "result", "itemKey", "overall", "isFinite", "concat", "onFollowResult", "navigateTo", "encodeURIComponent", "goPractice", "getCurrentPages", "navigateBack", "goList", "path", "onShareAppMessage", "noop", "onShow", "onHide", "destroy", "onUnload"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG word_card/pages/card/index.js:";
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
