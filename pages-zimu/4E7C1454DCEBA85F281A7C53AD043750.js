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
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 1:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 2:
                                    o.push(j + i[++j]);
                                    break;
                                case 3:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 5:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 6:
                                    throw k[i[++j]];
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
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]].call(n);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = q;
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 15:
                                    k[i[++j]] = "";
                                    break;
                                case 16:
                                    return k[i[++j]];
                                    break;
                                case 17:
                                    j += i[++j];
                                    break;
                                case 18:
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
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 20:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 21:
                                    k[i[++j]] = {};
                                    break;
                                case 22:
                                    k[i[++j]] = n;
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 24:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 34:
                                    o.pop();
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 36:
                                    k[i[++j]] = null;
                                    break;
                                case 37:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = n;
                                    return k[i[++j]];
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
__TENCENT_CHAOS_VM("Kkoi+hAsPgY2AiZiJDYaPD5iSjw8CjzkBikGUMAB6AJmkAOMA9gBgAP6ApgD7gMwCOYB6AFCIAgAQGAAaAA8JAgyWgQAZgQCJgQEQl4EBlQsBAg6Ci42AhI+JDZGPD4CCjyfAZQKHBQYAB4CJhYUHhgQFhQ8IBBWIiJWQkJWIiI8EB5WIiISPmYAQD4+JgBCNl4AOmI+NhRoAGIcYmgANgIWPmI2PEw+VD5oADg+ECwAPj4CGAY2AkpiNjw4YkxMPmIuYgIaPkxiDgZoLGBi0gUAODg+TGIuYgIgPkxiDghoLGZgYsIHADg4PkxiLmICJD5MYiQIaCxmYGL0BQA4PkxiYgIoHj4APtABPugBPugBAD7gAT7mAT50AD5ePl4+5AEAPsoBPuYBPt4BAD7qAT7kAT7GAQA+ygE+Wj7GAQA+yAE+3AE+XAA+6AE+6gE+8AEAPtIBPsIBPt4BAD7EAT7KAT7SAQA+XD7GAT7eAQA+2gE+Xj7gAQA+0gE+3AE+8gEAPtIBPtwBPr4BAD7aAT7SAT7cAQA+wgE+Xj7yAQA+0gE+3AE+zgEAPvIBPuoBPl4uNgIqHD42CDZQAh5EAEReRNgBRMoBAEToAUToAUTKAQBE5AFEXETaAShE4AEoRGZOHhw+NkQ8OB5MTGIeLh4CLGJMHhg4YkxWQkJWIiIcIBwAFgIeECAWChCuCbwEBmICJkokYiLiCUIgCAACFAAUFAAgQB4AFgBCIgQAVCQEAhoKDgIWILwCABQeACBIIBQWACAqIEIcAiwOCiIeJBQWJr8HAkwgHCY0JgIOHB4ATCAmHCAgQBAAIAAEvAdEIo4DChDqB/gCMhgEABoEAhwEBBwgGAASAhwWIBIYEBYgQhYaAFIgGAAQFiAQpQJNQh4mADYQHhweGAAUAiYQHhQKEJMIiAIyEgQAJAQCJgQEMhgEBh4SABYCHD4UHhYgFB4UJABSHhIAIBQeIHOlA1QkBAAaClQYJAAgGEgYPBwYFCQAGDwcIAocBrwFLhgCDh4gGBgcHiBWIiIyEgQAGAQCHAQEMhYEBhQSACACHD4mFCAQJhQmGABSFBIAECYUENYE2QkKPK8EvQtWHh48IBBWIiIuKAIAKAAoHhwAHG4ciAEccAAcjAEchAEcYgAcjAEcaByIAQAchgEcigEchAEAHIIBHHAcagAcjAEcYhyEAQAcigEcchyIAQAcchyMARxmAByKARyMARxiABxoHGYcbgAcahxgHFwoHNQBKBzmAToqKBwuHAICKCocFBAAKC4oAgAoACgeHAAcXBxcHF4AHGYcYhyKAQAcahxqHGoAHIoBHGgciAEAHIYBHIoBHIQBAByCARxwHGoAHIwBHGocbgAccBxmHGYAHIgBHIoBHGYAHIoBHGIccgAcaBxmHG4AHGocYBxcKBzUASgc5gE6KigcPBIqLioCBBwSKhQgABwuHAIGKhIcPCwqLioCCCoAKkIoAgoqFEIWAi4OBBAgJrUIAjAUFiYuAgZMFBwsTCooFFYUFBYoDChWIiJCFBwANh4UHBQWACYCIh4UJgoeKM0OHBYcACACHhIWIBgQEhZWHh4cJhYAFAIiICYUGB4gJjwQHlYiIhRgAEocYloAPgIUNmI+OD42YiA8UD5QPlAACj7fD8cP", false)(538, [], {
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
    }
}, ["require", "LETTERS", "createAudioSession", "createFeedbackPlayer", "module", "exports", null, "stop", void 0, "length", "indexOf", "audio", "obeyMuteSwitch", "onPlay", "markReady", "start", "onEnded", "end", "onError", "error", "src", "concat", "play", "createLetterPlayer"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-zimu/utils/audio.js:";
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
