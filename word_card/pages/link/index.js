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
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 1:
                                    k[i[++j]] = n;
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 3:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 5:
                                    j += i[++j];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 7:
                                    k[i[++j]] = {};
                                    break;
                                case 8:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 9:
                                    o.push(j + i[++j]);
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]] <= i[++j];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 16:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 17:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 18:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 19:
                                    k[i[++j]] = "";
                                    break;
                                case 20:
                                    return k[i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = q;
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 25:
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
                                case 26:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 31:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]] - k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 34:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 36:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]] = -k[i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 43:
                                    o.pop();
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 47:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 49:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 51:
                                    k[i[++j]] = k[i[++j]] >= i[++j];
                                    break;
                                case 52:
                                    throw k[i[++j]];
                                    break;
                                case 53:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 54:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 55:
                                    k[i[++j]] = null;
                                    break;
                                case 56:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 57:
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
                                case 58:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 59:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 60:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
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
__TENCENT_CHAOS_VM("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", false)(2897, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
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
}, ["length", "Math", "floor", "random", void 0, "require", "getCachedWordCardCollection", "Page", "loading", "phase", "cards", "totalPairs", "matchedCount", "combo", "moves", "selId", "wrongPair", "stars", "resultStars", "data", "filterType", "decodeURIComponent", "type", "filterLevel", "Number", "level", "loadGame", "onLoad", "audio", "wx", "createInnerAudioContext", "onReady", "_t", "clearTimeout", "stop", "destroy", null, "onUnload", "mark", "wrap", "prev", "next", "setData", "sent", "filter", "pic", "word", "slice", "forEach", "pairId", "cn", "pronunciationUrl", "src", "matched", "push", "concat", "uid", "kind", "catch", "showToast", "title", "icon", "currentTarget", "dataset", "idx", "playCard", "playFeedback", "setTimeout", "calcStars", "tapCard", "play", "restart", "navigateBack", "goback", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG word_card/pages/link/index.js:";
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
