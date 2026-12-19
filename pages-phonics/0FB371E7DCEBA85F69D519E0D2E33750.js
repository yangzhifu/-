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
            return function q() {
                var k = [d, g, c, this, arguments, q, i, 0];
                var r = void 0;
                var j = b;
                var n = [];
                var p, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 1:
                                    return k[i[++j]];
                                    break;
                                case 2:
                                    n.pop();
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 5:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 7:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 8:
                                    k[i[++j]] = r;
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 12:
                                    throw k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 14:
                                    n.push(j + i[++j]);
                                    break;
                                case 15:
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
                                case 16:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 17:
                                    k[i[++j]] = p;
                                    break;
                                case 18:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]] < k[i[++j]];
                                    break;
                                case 23:
                                    j += i[++j];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 26:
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
                                case 27:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = {};
                                    break;
                                case 31:
                                    k[i[++j]] = "";
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = Array(i[++j]);
                                    break
                            }
                        }
                    } catch (o) {
                        if (n.length > 0) {
                            f = j;
                            e = []
                        }
                        p = o;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(o, k, e) : o
                        }
                        j = n.pop();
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
__TENCENT_CHAOS_VM("QhIALuIJAiICHhocCAAaGggCEhIEAB4SABgeGhoeAggoFhweQB4YFgIeEjQqACgCGBY0KA4WpAecChQaFCosNCQCEiAaJAQiECSSAQQUHCAaJAIcFiAIABAAEAAgFiAIAiYAJgAgQiIABhYKEiAQABoCBCggGg4ovAi8BCQUHCAaEAIkEigyADQCIhIoNA4S2AeRAiIaGBoaGggAFjQIAh4AHgA0GioEABoyBAI8FBo0AhQMFDQaNAIWKB4ADBQ0KBwCICgqAAo0KAogNA4guQKfAQ4iqAaJAxIWEAAUAh4YHBQsHhYYAh4aHAgAEhAEABQCCBocFBoUEABAFhoUAhY4TAIwTABMLgIyKFpMLjguAjAuAC42AjQoNC42KjY0LjI0EgI6LjY0FDRaTC4GOjRCNAQoLho6ADQALiguGhIANAIuBhQ0CDQAKC4UNAZOLiQaEi4ILgIoNBQuBk40JBo6NAY0EiA0NAIGEjQ2HBIADhzhAZgGBtQBACQexALKAd4B7AKWA8gDpgGCAvQBvgMq6AGYAsICVIgCXBzoARIcGgAQAh4WHhAsIhwWAiJCKAAu+AM4GgIAGgAaGAICPBweFgImABCvBQQcFhAeEAIsABZoBBwQFh4WAjYAELYBAhwWECQaGBwQHAIcAiISIBQAGgIoLCAaGhgCKCggEhpAIiwgDiL0Ab0HFhoIABQAFAAaGhIIAjAmChoCKCggEho2IiAADiJr8wQ0JgIaIhYmAh4kkAMCFCAiFiQuwwYaKggAMBgKTAIuKC4qTCpMLiowGkxMAigoLhpMIEwuAgYSTDYcEgAOHJcF4gIaHggAGhoEABIQGgAWAhwcHhYmIhAcDiKzA58CNCACKiwSIAIUIL0JBBQiLBIgAiI+LC75CDQ0AhooEjQCHjR1AhQsKBI0JBQQLAIUHIEIBC7zAzQaAgYgKBoCJhr7BgIUJCAoGgAiACQ4KgIMKgAqJAIOKBQqJBIkEAAaAhAsJBoOLI8KmwFCFgA0JgIaIhYmAh4kEgIUICIWJC7BCRocCAAaEAQAEhQQABgCHBYcGCYeFBYOHsMIzwsCGg==", false)(651, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    }
}, ["module", "exports", "segments", "find", "position", void 0, "Array", "from", "word", "map", "text", "index", "spans", "some", "start", "end", "active", "silent_spans", "silent", "lettersFor", "length", "every", "correctSequence", "slice", "Math", "floor", "random", "shuffled"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/utils/word-model.js:";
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
