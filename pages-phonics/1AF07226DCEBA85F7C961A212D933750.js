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
                var l = void 0;
                var j = b;
                var m = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    return k[i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]] = "";
                                    break;
                                case 2:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 7:
                                    k[i[++j]] = {};
                                    break;
                                case 8:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = l;
                                    break;
                                case 10:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 12:
                                    j += i[++j];
                                    break;
                                case 13:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]] < k[i[++j]];
                                    break;
                                case 17:
                                    m.pop();
                                    break;
                                case 18:
                                    throw k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]] === i[++j];
                                    break;
                                case 20:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 22:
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
                                case 23:
                                    m.push(j + i[++j]);
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 27:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 33:
                                    k[i[++j]] = q;
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 35:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 36:
                                    k[i[++j]] = i[++j];
                                    break
                            }
                        }
                    } catch (p) {
                        if (m.length > 0) {
                            f = j;
                            e = []
                        }
                        q = p;
                        e.push(j);
                        if (0 === m.length) {
                            throw h ? h(p, k, e) : p
                        }
                        j = m.pop();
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
__TENCENT_CHAOS_VM("SDoAHEI0OmhCOEICDjo0QkhCAgowOjRCOEICEDowQkZCQlRCXgpGOjBCNBRGNEZSAkIoQnhC5gFC4AEoQsIBQtwBQkAoQuYBQugBQvIBKELYAULKAUJ6KEJEQsYBQt4BKELYAULeAULkAShCdEJGQsoBKEJqQm5CYihCYkLKAUJ2KELMAULeAULcAShC6AFCWkLuAShCygFC0gFCzgEoQtABQugBQnQoQm5CYEJgKEJ2QkRCfDg6AgwwQjpEWiAAEFpoAlooWnhaXlrmASha4AFawgFa3AEaWnwwLDBCEFo4PAIMWiw6RDogABA6FAo6WiwQPkZGOjRSRhimEB4UCAAgBAAWBAIGJiAABhAgAA4sOhwQLBQOHg4uBiQCJAYoFgA4LAIgNBQsNjSwCA42LrAI7gM4LAIiNBQsNjSEEIQDBjogAEhGACpaZEZARjpaNFJGSEYCND5GOFACCmZkUCBOPmY2TvAG9AoCOgA6BiAIADQQCjg0AgA0ADQMNiA25AruAjQ6UgZGIABGWlpeWlQ4MAIMQlowCjBCWmJAQkYwPjo6QjRSOhjeDUIiJCJERiAAOkZuADoEFAA4HgIeIhQeLAQgECT/AgIKHCIUJAAcDC4aLvoFuAE4OgIAOgA6QDA6bjg6AghaMDpGOjpeOlQKRlowOjRkRjhGAgo6ZEYmRjoCNkalAfcCAjRAEig0FC4kEggaJhweLgAaBtQBACQexALKAd4B7AKWA8gDpgEC9AGuAyroAZwCwgJUjAJcDOgBBiAWAAw4EjjMA5YDAjYY8AcsACKdAwIQEAAiLAIQIpgHAhAaACI4IgISIgAiAhgoGFwYXBheKBiAARjEARjCASgYxAEYygEY2AEoGF4Y5AEY6gEoGNwBGOgBGNIBKBjaARjKARheKBjQARjKARjYASgY4AEYygEY5AEoGOYBGF4Y3gEoGMQBGNQBGMoBKBjGARjoARimASgY4AEY5AEYygEoGMIBGMgBGGQoGFwY1AEY5gFAICIYEBIAIDggAhQgACAGGAIWDiIGHgIYBhQaABQiHhQGFAIcLAIQHpwJBBQiFB4GHgImLAQSGhQsAhQiHhQUIBgiEiIAIgI4QBggOAAYHiYIACAEABAEAjQWCgwUJhTQA8EFQBggOAAYHEZkPmJGOEYCCFpiRkZGRlRGXgo6WmJGNDQ6ODoCCkY0Ojw6RgQ2OocHvww2NPAHjwVENhYALDYSODYCGiIsNgI2KDbaATbaATbaAQIUKBR4FOYBFOABKBTCARTcARRAKBTmARToARTyASgU2AEUygEUeigURBTGARTeASgU2AEU3gEU5AEoFHQURhTKASgUahRuFGIoFGIUygEUdigUzAEU3gEU3AEoFOgBFFoU7gEoFMoBFNIBFM4BKBTQARToARR0KBRuFGAUYCgUdhREFHw4MAIMHhQwRDAWADIwGgIwKDB4MF4w5gEoMOABMMIBMNwBGjB8MBAeFDIwMBgiLDYQABg4HgIeIhQeLAQgECSLDAIKHCIUJAAcBm4IAAYgBAAMEgpulQnnCgBSBBAABBoABBIALokKIhjrB0AsNDY4LgICOCwuAhgaGEwCMBowzgE4EgIEEgASOhISGDACGCgYTBjCARjaARYY4AEYdjAkOCwSGDgeAgIYJC4CEhoSeDg4AgQ4ADg6ODgSMAISKBJMEtgBEugBGhJ2MCwYJDgSOBYCAhIsLgI4Gjh8OBgCBBgAGDoYGDgwAjgoOEw4zgE46AEaOHYwJBIsGDg4MgICOCQuAhgaGEQ4EgIEEgASOhISGDACGCgYTBjiARjqASgY3gEY6AEYdjAsOCQSGDgiAgIYLC4CLhouTjgSAgQSABI6EhIuMAIuKC5MLkYuZhYuci52MDAYLBIuADA0Rj4yRkYCND5GOFACCmZkUCBOPmY2TpkIlQQeEggAGggCFgQANBwKDC4SLuMNlRBAEig0FC4kEggaJhweLgAa", false)(1020, [], {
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
}, ["String", "replace", "RegExp", void 0, "split", "length", "concat", "slice", "join", "require", "module", "exports", "toRichTextHtml", "replaceAll", "splitSentenceWithMask", "map", "wordcolor", "word", "richWord", "normalizeWordList"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/utils/format.js:";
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
