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
                                    o.pop();
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 3:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 4:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 7:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 9:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 10:
                                    j += i[++j];
                                    break;
                                case 11:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 13:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]] == k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 20:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]].call(l);
                                    break;
                                case 23:
                                    k[i[++j]] = q;
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 26:
                                    k[i[++j]] = null;
                                    break;
                                case 27:
                                    k[i[++j]] = "";
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 29:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = {};
                                    break;
                                case 31:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 33:
                                    o.push(j + i[++j]);
                                    break;
                                case 34:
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
                                case 35:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 36:
                                    throw k[i[++j]];
                                    break;
                                case 37:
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
                                case 38:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 40:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 41:
                                    k[i[++j]] = l;
                                    break;
                                case 42:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 45:
                                    return k[i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 47:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 49:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = l;
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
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
__TENCENT_CHAOS_VM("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", false)(-1, [], {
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
}, ["require", "LETTERS", "GAMES", "createLetterPlayer", "Page", "letters", "games", "activeLetter", "earTraining", "heardCount", "completedGames", "soundHint", "data", "_player", "wx", "refreshProgress", void 0, "onLoad", "onShow", "read", "setData", "map", "upper", "toLowerCase", "lower", "tone", "heard", "includes", "length", "filter", "wins", "id", "completed", "currentTarget", "dataset", "letter", "stopEarTraining", "readLetter", "playLetter", "concat", "play", "push", "save", "end", "showToast", "title", "icon", "error", null, "_earTimer", "clearTimeout", "stop", "setTimeout", "toggleEarTraining", "mode", "some", "navigateTo", "url", "openGame", "openAnalysis", "practice", "onHide", "onUnload", "path", "onShareAppMessage"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-zimu/pages/index.js:";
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
