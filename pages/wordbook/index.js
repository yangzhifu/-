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
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 1:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 2:
                                    o.push(j + i[++j]);
                                    break;
                                case 3:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 4:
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
                                case 5:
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
                                    } catch (u) {}
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = q;
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 9:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 10:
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
                                    } catch (v) {}
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 13:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 16:
                                    k[i[++j]] = "";
                                    break;
                                case 17:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 18:
                                    j += i[++j];
                                    break;
                                case 19:
                                    throw k[i[++j]];
                                    break;
                                case 20:
                                    o.pop();
                                    break;
                                case 21:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 26:
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 28:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 29:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 35:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 36:
                                    k[i[++j]] = new k[i[++j]];
                                    break;
                                case 37:
                                    return k[i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]] >= i[++j];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 47:
                                    k[i[++j]] = {};
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 49:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 51:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 52:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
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
__TENCENT_CHAOS_VM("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", false)(2349, [], {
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
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date
    },
    set Date(_Date) {
        Date = _Date
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    }
}, ["require", "getFavoriteWords", "Page", "words", "modes", "list", "practiceMenuOpen", "missed", "todayCount", "legacyLesson", "legacyPhonics", "data", "menu", "length", void 0, "canPractice", "practiceUrl", "currentTarget", "dataset", "mode", "wx", "navigateTo", "url", "_hidden", "getWords", "Date", "setHours", "getStorageSync", "_words", "setData", "map", "id", "word", "phonetic", "meaning", "result", "img", "trim", "charAt", "toUpperCase", "initial", "filter", "reviewedAt", "Array", "isArray", "previewPracticeMenu", "onShow", "closePracticeMenu", "onHide", "_gone", "clearTimeout", "_practiceTimer", "onUnload", "startReview", "index", "src", "imageError", "find", "Number", "lessonIndex", "book_id", "unit_id", "openWord", "chooseWords", "openOldPhonics"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages/wordbook/index.js:";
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
