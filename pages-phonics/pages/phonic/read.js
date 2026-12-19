var __TENCENT_CHAOS_VM = function() {
    var a = function a(c, d, e) {
        var b = [],
            f = 0;
        while ((f++) < d) {
            b.push(c += e)
        }
        return b
    };
    var c = function c(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""),
            j = f.length,
            b, a, d = 0,
            e = 0,
            h = [];
        for (; e < j; e++) {
            a = g[f.charCodeAt(e)];
            ~a && (b = d % 4 ? 64 * b + a : a, (d++) % 4) ? h.push(255 & b >> (-2 * d & 6)) : 0
        }
        return h
    };
    var d = function d(a) {
        return a >> 1 ^ -(1 & a)
    };
    var b = function b(i) {
        var f = [];
        var g = new Int8Array(c(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var e = 127 & a;
            if (a >= 0) {
                f.push(d(e));
                continue
            }
            a = g[h++];
            e |= (127 & a) << 7;
            if (a >= 0) {
                f.push(d(e));
                continue
            }
            a = g[h++];
            e |= (127 & a) << 14;
            if (a >= 0) {
                f.push(d(e));
                continue
            }
            a = g[h++];
            e |= (127 & a) << 21;
            if (a >= 0) {
                f.push(d(e));
                continue
            }
            a = g[h++];
            e |= a << 28;
            f.push(d(e))
        }
        return f
    };
    var e = [];
    var f;
    var g = a(0, 43, 0).concat([62, 0, 62, 0, 63]).concat(a(51, 10, 1)).concat(a(0, 8, 0)).concat(a(0, 25, 1)).concat([0, 0, 0, 0, 63, 0]).concat(a(25, 26, 1));
    var h = b;
    return function g(b, c) {
        var i = h(b);
        var d, a;
        var a = function(b, c, d, g, h) {
            return function r() {
                var k = [d, g, c, this, arguments, r, i, 0];
                var l = void 0;
                var j = b;
                var o = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]] = q;
                                    break;
                                case 1:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 2:
                                    j += i[++j];
                                    break;
                                case 3:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 7:
                                    k[i[++j]] = "";
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 9:
                                    o.push(j + i[++j]);
                                    break;
                                case 10:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 16:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 18:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 23:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 24:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 25:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = null;
                                    break;
                                case 28:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 30:
                                    o.pop();
                                    break;
                                case 31:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 33:
                                    m = [];
                                    for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                    k[i[++j]] = a(j + i[++j], m, d, g, h);
                                    try {
                                        Object.defineProperty(k[i[j - 1]], "length", {
                                            value: i[++j],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (t) {}
                                    break;
                                case 34:
                                    k[i[++j]] = {};
                                    break;
                                case 35:
                                    throw k[i[++j]];
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 37:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 39:
                                    k[i[++j]] = null;
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = -k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    m = [];
                                    for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                    k[i[++j]] = a(j + i[++j], m, d, g, h);
                                    try {
                                        Object.defineProperty(k[i[j - 1]], "length", {
                                            value: i[++j],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (u) {}
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 45:
                                    return k[i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 47:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 49:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 51:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 52:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 53:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 54:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 57:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 58:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 59:
                                    k[i[++j]] = k[i[++j]];
                                    break
                            }
                        }
                    } catch (p) {
                        if (o.length > 0) {
                            f = j;
                            e = []
                        }
                        q = p;
                        e.push(j);
                        if (0 === o.length) {
                            throw h ? h(p, k, e) : p
                        }
                        j = o.pop();
                        e.pop()
                    }
                }
            }
        };
        return c ? d : a
    }
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b)
    }
    return b instanceof a
}
__TENCENT_CHAOS_VM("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", false)(2754, [], {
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
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent
    }
}, ["require", "getWord", "createAudioController", "playAudio", "safeDestroy", "toRichTextHtml", "normalizeWordList", "buildTargetSentence", "Page", "title", "note", "sentence", "words", "sentenceTarget", "reading", "earMode", "followPanelActive", null, "noteScore", "sentenceScore", "wordScores", "data", "decodeURIComponent", "word", "setData", "wordcolor", "richWord", "map", void 0, "mp3_splitWord", "push", "src", "forEach", "earQueue", "earIndex", "onLoad", "player", "playEarNext", "length", "onReady", "stop", "onHide", "onUnload", "currentTarget", "dataset", "Number", "play", "wx", "showToast", "icon", "toggleEarMode", "onFollowPanelOpen", "onFollowPanelClose", "detail", "itemKey", "status", "result", "overall", "isNaN", "concat", "onFollowResult", "navigateTo", "encodeURIComponent", "url", "goPractice", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/pages/phonic/read.js:";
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
