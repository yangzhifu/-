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
                var o = void 0;
                var j = b;
                var n = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 1:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]].call(o);
                                    break;
                                case 5:
                                    k[i[++j]] = q;
                                    break;
                                case 6:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 7:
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
                                case 8:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 11:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 12:
                                    k[i[++j]] = new k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = "";
                                    break;
                                case 14:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 16:
                                    throw k[i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 18:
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
                                    } catch (u) {}
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 19:
                                    j += i[++j];
                                    break;
                                case 20:
                                    k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 22:
                                    n.push(j + i[++j]);
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    return k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = "";
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                    break;
                                case 30:
                                    k[i[++j]] = {};
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 32:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 37:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 41:
                                    return k[i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 47:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 48:
                                    n.pop();
                                    break;
                                case 49:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 50:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 51:
                                    k[i[++j]] = o;
                                    break;
                                case 52:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 53:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 54:
                                    k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                    break
                            }
                        }
                    } catch (p) {
                        if (n.length > 0) {
                            f = j;
                            e = []
                        }
                        q = p;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(p, k, e) : p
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
__TENCENT_CHAOS_VM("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", false)(825, [], {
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    },
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set
    },
    set Set(_Set) {
        Set = _Set
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date
    },
    set Date(_Date) {
        Date = _Date
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    }
}, ["wx", "getStorageSync", void 0, "Number", "isInteger", 4294967295, "Array", "isArray", "filter", "word_id", "count", "lastStudied", "module", "exports", "getFavoriteWords", "Set", "has", "delete", "add", "from", "setStorageSync", "toggleFavoriteWord", "getProgress", "Date", "concat", "getFullYear", "String", "getMonth", "padStart", "getDate", "recordWordStudy", "getFavorites", "toggleFavorite", "some", "push", "word", "phonetic", "book_id", "group_id", "meanings", "join", "meaning", "images", "img", "audio", "url", "sound", "getWordProgress", "recordStudy"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/phonics-learning.js:";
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
