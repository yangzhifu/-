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
                var m = void 0;
                var j = b;
                var l = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 3:
                                    return k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 6:
                                    throw k[i[++j]];
                                    break;
                                case 7:
                                    l.pop();
                                    break;
                                case 8:
                                    j += i[++j];
                                    break;
                                case 9:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 11:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 12:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 13:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 14:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 16:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]][i[++j]];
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
                                    n = [];
                                    for (o = i[++j]; o > 0; o--) n.push(k[i[++j]]);
                                    k[i[++j]] = a(j + i[++j], n, d, g, h);
                                    try {
                                        Object.defineProperty(k[i[j - 1]], "length", {
                                            value: i[++j],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (t) {}
                                    break;
                                case 21:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 22:
                                    k[i[++j]] = m;
                                    return k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 25:
                                    k[i[++j]] = "";
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                    break;
                                case 28:
                                    l.push(j + i[++j]);
                                    break;
                                case 29:
                                    k[i[++j]] = q;
                                    break;
                                case 30:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break
                            }
                        }
                    } catch (p) {
                        if (l.length > 0) {
                            f = j;
                            e = []
                        }
                        q = p;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(p, k, e) : p
                        }
                        j = l.pop();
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
__TENCENT_CHAOS_VM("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", false)(51, [], {
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page
    },
    set Page(_Page) {
        Page = _Page
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent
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
    }
}, ["Page", "key", "title", "desc", "icon", "bg", "page", "quizTitle", "games", "data", "qType", "encodeURIComponent", "type", "qLevel", "Number", "level", void 0, "onLoad", "currentTarget", "dataset", "concat", "wx", "navigateTo", "url", "goGame", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG word_card/pages/games/index.js:";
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
