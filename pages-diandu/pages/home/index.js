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
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 1:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 2:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 3:
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 5:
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
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = {};
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 9:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 14:
                                    k[i[++j]] = "";
                                    break;
                                case 15:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = "";
                                    break;
                                case 17:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 21:
                                    return k[i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = null;
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    return k[i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 30:
                                    throw k[i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 32:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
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
                                case 35:
                                    o.pop();
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 39:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 40:
                                    j += i[++j];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 42:
                                    k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                    break;
                                case 43:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 44:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 47:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    break;
                                case 49:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 50:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 51:
                                    k[i[++j]] = q;
                                    break;
                                case 52:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 53:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 54:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 55:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 56:
                                    o.push(j + i[++j]);
                                    break;
                                case 57:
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
__TENCENT_CHAOS_VM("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", false)(2374, [], {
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
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set
    },
    set Set(_Set) {
        Set = _Set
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
}, ["require", "bookName", "getProgress", "Page", "loading", "error", "series", "selected", "books", "progress", "coverErrors", "data", "load", void 0, "onLoad", "setData", "onShow", "mark", "wrap", "prev", "next", "getBooks", "sent", "_gone", "abrupt", "_books", "map", "name", "Set", "find", "id", "bookId", "filter", "catch", "message", "finish", "stop", null, "currentTarget", "dataset", "selectSeries", "wx", "navigateTo", "concat", "encodeURIComponent", "url", "openBook", "resume", "coverError", "onUnload", "title", "path", "onShareAppMessage"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-diandu/pages/home/index.js:";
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
