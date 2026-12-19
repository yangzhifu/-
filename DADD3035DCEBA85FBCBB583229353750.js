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
                                    l.pop();
                                    break;
                                case 1:
                                    l.push(j + i[++j]);
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 3:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] = m;
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 8:
                                    throw k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]] < k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]] = ++k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = {};
                                    break;
                                case 19:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 20:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = !k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]] - 0;
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 30:
                                    j += i[++j];
                                    break;
                                case 31:
                                    return k[i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]] > k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 35:
                                    k[i[++j]] = q;
                                    break;
                                case 36:
                                    k[i[++j]] = --k[i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]].call(m);
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]] - k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 44:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 47:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 49:
                                    k[i[++j]] = null;
                                    break;
                                case 50:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 51:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 52:
                                    k[i[++j]] = "";
                                    break;
                                case 53:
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
                                case 54:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    j += i[++j];
                                    break;
                                case 55:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 57:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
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
__TENCENT_CHAOS_VM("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", false)(1769, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    }
}, ["require", "module", "exports", "Array", "from", "String", "length", "fill", null, "isArray", "slice", "sort", "position", void 0, "s", "value", "spans", "start", "audio", "find", "url", "f", "Number", "isInteger", "end", "join", "push", "id", "group", "label", "placed", "tone", "n", "done", "e", "sound", "ipa", "RegExp", "test", "fixed", "blocks", "slots", "buildBlocks", "Math", "random", "floor", "shuffle", "x", "left", "right", "y", "top", "bottom", "dropTarget"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/spelling-blocks.js:";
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
