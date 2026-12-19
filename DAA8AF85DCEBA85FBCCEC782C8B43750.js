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
                                    return k[i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = m;
                                    return k[i[++j]];
                                    break;
                                case 3:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = "";
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 11:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 12:
                                    j += i[++j];
                                    break;
                                case 13:
                                    l.pop();
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = m;
                                    return k[i[++j]];
                                    break;
                                case 16:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 18:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 19:
                                    throw k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]] = q;
                                    break;
                                case 21:
                                    l.push(j + i[++j]);
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    j += i[++j];
                                    break;
                                case 25:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 26:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 27:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 30:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 32:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 35:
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
                                case 36:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 37:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                    break;
                                case 41:
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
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
__TENCENT_CHAOS_VM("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", false)(177, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require
    },
    set require(_require) {
        require = _require
    },
    get module() {
        return "undefined" == typeof module ? void 0 : module
    },
    set module(_module) {
        module = _module
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    }
}, ["require", "title", "subtitle", "symbol", "type", "hot", "_previewShown", "_hidden", "_gone", "canPractice", "setData", "practiceMenuOpen", "_practiceTimer", "setTimeout", "closePracticeMenu", void 0, "previewPracticeMenu", "clearTimeout", "data", "togglePracticeMenu", "currentTarget", "dataset", "mode", "some", "navigateTo", "choosePractice", "noop", "module", "exports", "modes", "menu", "includes", "practiceUrl", "source", "practiceWords", "book_id", "unit_id", "loadWords"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/lesson-practice.js:";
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
