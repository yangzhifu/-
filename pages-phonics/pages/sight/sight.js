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
                var n = void 0;
                var j = b;
                var o = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 1:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 4:
                                    throw k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 6:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 15:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 17:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 22:
                                    j += i[++j];
                                    break;
                                case 23:
                                    k[i[++j]] = {};
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 25:
                                    k[i[++j]] = "";
                                    break;
                                case 26:
                                    o.pop();
                                    break;
                                case 27:
                                    o.push(j + i[++j]);
                                    break;
                                case 28:
                                    k[i[++j]] = null;
                                    break;
                                case 29:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = q;
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = a(j + i[++j], l, d, g, h);
                                    try {
                                        Object.defineProperty(k[i[j - 1]], "length", {
                                            value: i[++j],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (t) {}
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 36:
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 38:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]] = -k[i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 47:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 49:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 50:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 51:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 52:
                                    return k[i[++j]];
                                    break;
                                case 53:
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 54:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = a(j + i[++j], l, d, g, h);
                                    try {
                                        Object.defineProperty(k[i[j - 1]], "length", {
                                            value: i[++j],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (u) {}
                                    break;
                                case 55:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 56:
                                    k[i[++j]][i[++j]] = k[i[++j]];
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
__TENCENT_CHAOS_VM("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", false)(3359, [], {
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
}, ["require", "getSightWord", "createAudioController", "playAudio", "safeDestroy", "splitSentenceWithMask", "buildTargetSentence", "Page", "word", "word_mp3", "word_tr", "sentence_notes", "sentence_mp3", "sentence_tr", "img_url", "reading", "earMode", "sentence_raw", "sentence_target", "followScores", null, "wordScore", "followPanelActive", "data", "decodeURIComponent", "sentence", "setData", "map", void 0, "push", "src", "forEach", "fileID", "earQueue", "earIndex", "onLoad", "player", "playEarNext", "length", "onReady", "stop", "onUnload", "currentTarget", "dataset", "Number", "playsound", "wx", "showToast", "title", "icon", "toggleEarMode", "onFollowPanelOpen", "onFollowPanelClose", "detail", "itemKey", "isNaN", "status", "result", "overall", "concat", "onFollowResult", "navigateTo", "encodeURIComponent", "url", "toPractice", "todownimg"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/pages/sight/sight.js:";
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
