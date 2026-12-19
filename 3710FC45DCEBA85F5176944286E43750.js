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
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    k[i[++j]] = !k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 5:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]] < k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = null;
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]] - k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 12:
                                    throw k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 14:
                                    j += i[++j];
                                    break;
                                case 15:
                                    o.push(j + i[++j]);
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]] / k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = i[++j] - k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]] > k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 22:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]] <= i[++j];
                                    break;
                                case 25:
                                    k[i[++j]] = q;
                                    break;
                                case 26:
                                    k[i[++j]] = {};
                                    break;
                                case 27:
                                    return k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = --k[i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]][i[++j]] = k[i[++j]];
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
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 33:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 36:
                                    k[i[++j]] = new k[i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 39:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 41:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 42:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 46:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 47:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 48:
                                    k[i[++j]] = ++k[i[++j]];
                                    break;
                                case 49:
                                    o.pop();
                                    break;
                                case 50:
                                    k[i[++j]] = "";
                                    break;
                                case 51:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 52:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 53:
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
                                case 54:
                                    k[i[++j]] = k[i[++j]] === i[++j];
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 57:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 58:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 59:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 60:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 61:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 62:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 63:
                                    k[i[++j]] = n;
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 64:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 65:
                                    k[i[++j]] = k[i[++j]] - 0;
                                    break;
                                case 66:
                                    k[i[++j]] = n;
                                    break;
                                case 67:
                                    k[i[++j]][i[++j]] = k[i[++j]];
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
__TENCENT_CHAOS_VM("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", false)(2422, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
    },
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set
    },
    set Set(_Set) {
        Set = _Set
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object
    },
    set Object(_Object) {
        Object = _Object
    },
    get Map() {
        return "undefined" == typeof Map ? void 0 : Map
    },
    set Map(_Map) {
        Map = _Map
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean
    }
}, ["length", void 0, "Math", "random", "slice", "floor", "String", "replace", "RegExp", "split", "trim", "Set", "filter", "word", "toLowerCase", "meaning", "id", "has", "add", "map", "shortMeaning", "key", "kind", "label", "pair", "entry", "abs", "x", "y", "tiles", "mode", "some", "layer", "require", "module", "exports", "includes", "Object", "assign", "round", "rounds", "total", "queue", "matched", "serial", .5, "push", "Map", "reduce", null, "forEach", "get", "set", "boardRows", "ceil", "flatMap", "create", "canMatch", "shift", "concat", "Boolean", "splice", "removePair", "prepare", "isBlocked"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/match-engine.js:";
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
