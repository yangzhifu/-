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
                var n, o, p, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 6:
                                    o = [];
                                    for (p = i[++j]; p > 0; p--) o.push(k[i[++j]]);
                                    k[i[++j]] = a(j + i[++j], o, d, g, h);
                                    try {
                                        Object.defineProperty(k[i[j - 1]], "length", {
                                            value: i[++j],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (t) {}
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 8:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 9:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 10:
                                    j += i[++j];
                                    break;
                                case 11:
                                    k[i[++j]] = n;
                                    throw k[i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = {};
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                    break;
                                case 15:
                                    k[i[++j]] = n;
                                    k[i[++j]] = k[i[++j]];
                                    l.push(j + i[++j]);
                                    break;
                                case 16:
                                    l.pop();
                                    break;
                                case 17:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                    break;
                                case 19:
                                    l.push(j + i[++j]);
                                    l.pop();
                                    break;
                                case 20:
                                    k[i[++j]] = "";
                                    break;
                                case 21:
                                    l.push(j + i[++j]);
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 23:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 24:
                                    return k[i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = m;
                                    return k[i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]];
                                    break
                            }
                        }
                    } catch (q) {
                        if (l.length > 0) {
                            f = j;
                            e = []
                        }
                        n = q;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(q, k, e) : q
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
__TENCENT_CHAOS_VM("BiwEAD4EAjYEBABIBAY+QAoquAU6NAIINAA0GAIKLCA0GAAYLAAOPCA0GD4oPBgcKBIc1gGIBAoYAhI8KBg0HiY8Eh4W/gQSHI4DGhIeBu4EMCgaPDA8ABg2AAogAhA8KCAIIBg8PkQgACA2AAo8AhIYKDwIPCAYPiY8GCREEiTuC+oCOiACDCAAIDwCDiwYIDwOHBggKBIc9gF9HjwkPOAEIDg4OBIcswFBFhgYBigIABIIAioEAD4QCio7Oi4CCC4ALjQCFCw6LjQANCoALjweAhAKJgIaHCgmIjweHAAcAhwKNgIcHigcIjwcHgAeAhIKFAIaHBImIjweHAAcAh4KGgIeHhIcIjwcHgQgOi40PCA4ODgaGDAYMhAAMhwAMhIAMiQAJpwJFNgCCjwCEBgoPDQeRBgSHu0DxwMYJCYSJMkDJSg8EDzeATzEATzUARA8ygE8xgE86AEAGD4ACCAYKDQcPCAYHBwSHKMEsQMCkAHuAvgCGJYDUKgBlAHwA9oCRIwBSNoBcBD0AmCmAYIB5AEeGBoY9gcaGDAYHhgaGLUDIDAWADxIAAAYSAAaIBw0GCAoGiAuGEYCECIYRkQARgISIhhGJjxGPDQgGD4WRipnOkYCCEYARhgCFCwgRhgAGCwABCIgRhgWIDAWFjw8CiICACIAIigUEBRcFFwUXhAUgAEUxAEUwgEQFMQBFMoBFNgBEBReFOQBFOoBEBTcARToARTSARAU2gEUygEUXhAU0AEUygEU2AEQFOABFMoBFOQBEBTmARReFN4BEBTEARTUARTKARAUxgEU6AEUpgEQFOABFOQBFMoBEBTCARTIARRkEBRcFNQBFOYBCBgiFDYQABgKGAIAGAAYKBQQFFwUXBReEBSAARTEARTCARAUxAEUygEU2AEQFF4U5AEU6gEQFNwBFOgBFNIBEBTaARTKARReEBTQARTKARTYARAU4AEUygEU5AEQFOYBFF4U6AEQFPIBFOABFMoBEBTeARTMARRcAhTUASQU5gEiGBQ2HAAiCiICACIAIigUEBRuFGwUZhAUahSKARRkEBRsFGIUiAEQFIYBFIoBFIQBEBSCARRwFGoQFIwBFGIUYBAUahRmFHAQFIIBFGwUbBAUbhSCARSIARAUZBRmFG4QFGoUYBRcAhTUASQU5gEYIhQKFAICIhgUNhIAIigiECLIASLSASLCARAi3AEiyAEi6gEQIr4BIuQBIsoBECLCASLIASLSARAi3AEizgEivgECIuwBAiJiNiQAIjoiAgQiACIUAgYuGCACGAwIJBwSEBadDQAiGCAWABYCIAwCJCDzCgQiGBYgIiIUGDgYGBYiIhYYGBIkxwyjCQ==", false)(270, [], {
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
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    }
}, ["require", "migrateID", "module", "exports", "wx", "getStorageSync", "Array", "isArray", "bookId", "pageId", "setStorageSync", void 0, "getProgress", "id", "title", "label", "saveProgress"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-diandu/utils/progress.js:";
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
