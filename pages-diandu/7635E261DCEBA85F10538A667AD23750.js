var a = function(a) {
    return a && "undefined" != typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a
};
var __TENCENT_CHAOS_VM = function() {
    var b = function b(c, d, e) {
        var a = [],
            f = 0;
        while ((f++) < d) {
            a.push(c += e)
        }
        return a
    };
    var d = function d(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""),
            j = f.length,
            b, a, c = 0,
            e = 0,
            g = [];
        for (; e < j; e++) {
            a = h[f.charCodeAt(e)];
            ~a && (b = c % 4 ? 64 * b + a : a, (c++) % 4) ? g.push(255 & b >> (-2 * c & 6)) : 0
        }
        return g
    };
    var e = function e(a) {
        return a >> 1 ^ -(1 & a)
    };
    var c = function c(i) {
        var f = [];
        var g = new Int8Array(d(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var b = 127 & a;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 7;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 14;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 21;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= a << 28;
            f.push(e(b))
        }
        return f
    };
    var f = [];
    var g;
    var h = b(0, 43, 0).concat([62, 0, 62, 0, 63]).concat(b(51, 10, 1)).concat(b(0, 8, 0)).concat(b(0, 25, 1)).concat([0, 0, 0, 0, 63, 0]).concat(b(25, 26, 1));
    var i = c;
    return function h(c, d) {
        var j = i(c);
        var e, b;
        var b = function(c, d, e, h, i) {
            return function s() {
                var l = [e, h, d, this, arguments, s, j, 0];
                var p = void 0;
                var k = c;
                var o = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                                case 0:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 1:
                                    k += j[++k];
                                    break;
                                case 2:
                                    m = [];
                                    for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                    l[j[++k]] = b(k + j[++k], m, e, h, i);
                                    try {
                                        Object.defineProperty(l[j[k - 1]], "length", {
                                            value: j[++k],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (u) {}
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 3:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 4:
                                    l[j[++k]] = "";
                                    break;
                                case 5:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 6:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 7:
                                    l[j[++k]] = l[j[++k]] > j[++k];
                                    break;
                                case 8:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 9:
                                    l[j[++k]] = l[j[++k]] + l[j[++k]];
                                    break;
                                case 10:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 11:
                                    l[j[++k]] = l[j[++k]] < l[j[++k]];
                                    break;
                                case 12:
                                    l[j[++k]] = p;
                                    break;
                                case 13:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 14:
                                    o.pop();
                                    break;
                                case 15:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                    break;
                                case 16:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break;
                                case 17:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 18:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 19:
                                    l[j[++k]] = j[++k];
                                    break;
                                case 20:
                                    l[j[++k]] = {};
                                    break;
                                case 21:
                                    l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                    break;
                                case 22:
                                    l[j[++k]] = l[j[++k]] <= l[j[++k]];
                                    break;
                                case 23:
                                    m = [];
                                    for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                    l[j[++k]] = b(k + j[++k], m, e, h, i);
                                    try {
                                        Object.defineProperty(l[j[k - 1]], "length", {
                                            value: j[++k],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (v) {}
                                    break;
                                case 24:
                                    return l[j[++k]];
                                    break;
                                case 25:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 26:
                                    o.push(k + j[++k]);
                                    break;
                                case 27:
                                    throw l[j[++k]];
                                    break;
                                case 28:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 29:
                                    l[j[++k]] = l[j[++k]].call(p, l[j[++k]], l[j[++k]]);
                                    break;
                                case 30:
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 31:
                                    l[j[++k]] = Array(j[++k]);
                                    l[j[++k]] = Array(j[++k]);
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 32:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 33:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 34:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 35:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 36:
                                    l[j[++k]] = r;
                                    break
                            }
                        }
                    } catch (q) {
                        if (o.length > 0) {
                            g = k;
                            f = []
                        }
                        r = q;
                        f.push(k);
                        if (0 === o.length) {
                            throw i ? i(q, l, f) : q
                        }
                        k = o.pop();
                        f.pop()
                    }
                }
            }
        };
        return d ? e : b
    }
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b)
    }
    return b instanceof a
}
__TENCENT_CHAOS_VM("ChQwMBQkLgISNiguJi4AJiYMQCI2KC4mHiYSAC4mFEIaIi5EGswBwAFGMAgAKgQAJgoIMgYy3AEy6gEy2gEGMsQBMsoBMuQBPDowIBgyOkQY0geSARAUCABGGAQAHAQCHgoeEhgAGhIURBpemAEQJh4AJC4CEiIoLiYuDBo2IiguKi4mNgoULgoaFEQa9wHMCAgwMDAwEAowFDAwMBoIMgYy5gEy6AEy5AEGMtIBMtwBMs4BPBgwIDQyGEQ0jAi6AR4SHAAaEhQwGkQkxgalAUYcCAAkBAAgChAiJAAkHgIOGCIeCB4GHnAecB7QAQYexAEecB5wEhocHhoeGCIaJBoCEBgeGgAaGB4kGAISHhoYJhgAJiIMQCYeGhgiMCZENAbIBiQYAgo6MBgQMioAJCICChoyGBY0OhpENJQG9AkEAiIWgQQCEAAWBAIkFu8BAhwAFgQEEBwW8gQCEgAWJBYCFBYAFggaBhpcGlwaXgYa2gEa0gEa3AEGGtIBGuABGuQBBhreARrOARrkAQYawgEa2gEavgEGGtwBGuABGtoBBhpeGsYBGuQBBhryARrgARroAQYa3gEaWhrUAQYa5gEaXhrSAQYa3AEayAEaygEGGvABGlwa1AE4GuYBKhQWGiIkABQIFAYUYhRwFGgGFGgUbBRuBhRoFGgUYAYUbhRmFG4GFGAUchRqBhRqFGIUbDgUYjgUaiIiABQkFAIWFAAUEBoCGCgWECACGi4GEhAcJqwEAjIWICYQJgIcLgQSECDxBgIyFiYgMhQaFhgWMBZIFjYWHi4sACIuHBIWIhwwFh4iGAAuIhAKHC5EHC+CBCQYAgAYABgkOgICMhg6GjgyGDBEOLQBzAMIFDAUJDICBDIAMioUMjAwFAgmMCa2Aj5I6gMy/gLOAW5s+AICjAIAhgGiAtIBqgKKASjeAzI4jgEQKAgARh4EABIEAioKCCYGJuYBJugBJuQBBibSASbcASbOATwuKCAkJi4UJCREJM0HrgIOODAARDivAbcBRBq7CMcIRDTXCvYBCBgGGLwBGLYBGGIGGFoYchi6AQYYtgEYYBhaBhhyGLoBGPYBBhhgGFgYYgYYchj6ARhICDIkOgIGOgA6Ojo6GDIkMgIIGDoyGjQYOjBENNcHlQE+EAAcABIADCQADCIANOkDHALLBxAQCAAQHgQARhgEAiwEBCoKHi4eACIuEEQitwqBBAgUMBREOL8DxwMIFjAWCC4GLrwBLrYBLmAGLlouci7CAQYuWi7MAS66AQYu9gEubC76AQYutgEuYi5aBi5yLroBLrYBBi5gLloucgYuugEu9gEuYAYuWC5iLnI4LvoBOC5ICCYkIgIGIgAiOiIiLiYkJgIILiImGiYuIigUJCZEJP0E6QwQGioALDQwGkQ0xw75AQ==", false)(760, [], {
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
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
    }
}, ["Number", "isSafeInteger", "String", "RegExp", "test", "length", void 0, "MD5", "toString", "slice", "require", "module", "exports", "migrateID", "recordingID"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-diandu/utils/id.js:";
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
