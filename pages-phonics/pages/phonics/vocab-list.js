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
                var m = void 0;
                var k = c;
                var p = [];
                var r, n, o, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                                case 0:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 1:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 2:
                                    l[j[++k]] = {};
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = "";
                                    break;
                                case 3:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                    break;
                                case 4:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 5:
                                    l[j[++k]] = l[j[++k]].call(m);
                                    break;
                                case 6:
                                    l[j[++k]] = Array(j[++k]);
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 7:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    n = [];
                                    for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                    l[j[++k]] = b(k + j[++k], n, e, h, i);
                                    try {
                                        Object.defineProperty(l[j[k - 1]], "length", {
                                            value: j[++k],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (u) {}
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 8:
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 9:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 10:
                                    p.pop();
                                    break;
                                case 11:
                                    l[j[++k]] = {};
                                    break;
                                case 12:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 13:
                                    k += j[++k];
                                    break;
                                case 14:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                    break;
                                case 15:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = {};
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 16:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 17:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 18:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 19:
                                    l[j[++k]] = r;
                                    break;
                                case 20:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 21:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                    break;
                                case 22:
                                    l[j[++k]] = m;
                                    return l[j[++k]];
                                    break;
                                case 23:
                                    l[j[++k]] = "";
                                    break;
                                case 24:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 25:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    l[j[++k]] = m;
                                    break;
                                case 26:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = "";
                                    break;
                                case 27:
                                    throw l[j[++k]];
                                    break;
                                case 28:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 29:
                                    n = [];
                                    for (o = j[++k]; o > 0; o--) n.push(l[j[++k]]);
                                    l[j[++k]] = b(k + j[++k], n, e, h, i);
                                    try {
                                        Object.defineProperty(l[j[k - 1]], "length", {
                                            value: j[++k],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (v) {}
                                    break;
                                case 30:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 31:
                                    l[j[++k]] = l[j[++k]] + l[j[++k]];
                                    break;
                                case 32:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 33:
                                    p.push(k + j[++k]);
                                    break;
                                case 34:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 35:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 36:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 37:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 38:
                                    return l[j[++k]];
                                    break;
                                case 39:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 40:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = {};
                                    break;
                                case 41:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 42:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 43:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break
                            }
                        }
                    } catch (q) {
                        if (p.length > 0) {
                            g = k;
                            f = []
                        }
                        r = q;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(q, l, f) : q
                        }
                        k = p.pop();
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
__TENCENT_CHAOS_VM("IhgCNBgAGD4CNh4uGD4+EgI4Mj4SJDouGD5CTEIgGCQuJggmTCbEASbeAQgm3gEm1gEmvgEIJtIBJsgBJnoiPgIUKCY+EgIwPC40Ei4SCBJMEs4BEuQBCBLeARLqARLgAQgSvgES0gESyAFIEnoCFCgmLhIiIgIUEhQ+PgIyPC40PhI+EhQuPhgYPiA6GCAkGBqFAgA+CAA8BAAAIAQCIjwAKhYCEhQ+FhYiFCBCFgAkIAAWIAAWFAY4FhQ+FhIENioCGhQIFMztAhTAuQIUwqwDThTglQMUtPwHIhYCFCIUFhoCFjweQhouGggaQBr4ARpACBqAnAManNACGsztAk4awLkCGrT8BwIsIhQeGiIYAhQyLBYWAhg8MEIWODDACeIJIBAKBBoUAkISCBLUhwQS7MQDEviLAwgS9q8EEr7UAxKarwQIEticAxKa5AISwLkCShoUEhICSC4UVBoSFEwaRhYIAC4YCBjmARjoARjkAQgY0gEY3AEYzgEQFBZWEBgUTBBGJgIkPCIeJjoAJk8CEhgiHiYyPCwYOhYoPCBMIEYSCAAgHgoiGAI0GAAYEAI2Hi4YEBAiAjguJAgkXiTgASTCAQgkzgEkygEk5gEIJFok4AEk0AEIJN4BJNwBJNIBCCTGASTmASReCCTgASTCASTOAQgkygEk5gEkXggk4AEk0AEk3gEIJNwBJNIBJMYBCCTmASReJNgBCCTSASTmASToAQgkfiTYASTKAQgkzgEkwgEkxgEIJPIBJK4BJN4BCCTkASTIASR6IhwCFCYkHBwCPDwcABwiFAIqGhIUFAIsMCwaFBQCPhosFBwUHBoSGiYkFDIQIhooLhgQEEwQIBYKBBoYAkIQCBDUhwQQ7MQDEPiLAwgQ9q8EEL7UAxCarwQIENicAxCa5AIQwLkCShoYEBACRC4YCBheGOABGMIBCBjOARjKARjmAQgYWhjgARjQAQgY3gEY3AEY0gEIGMYBGOYBGF4IGOABGMIBGM4BCBjKARjmARheCBjgARjQARjeAQgY3AEY0gEYxgEIGOYBGF4Y7AEIGN4BGMYBGMIBCBjEARhaGNgBCBjSARjmARjoAVQaEBhMGkYWCAAgHAoiJgIOGAYmJgIKPD4YJiImAigmACYYAio8KBYYIhgCLBIoGBgCLjwoEhgcGCYoPCg+GCA0KDg0xALoAQAqBAAcBAIALgQEEgQGRDAKMioAChQyRjICEDwiFDI6BBwuMokKAhImIhQyRDgmJhIACjImIB4yRCgGMgIeHhYoMjwyAgpKPDI4LAIMIjICIDIAMiYCIjwiMiYSJiIyHjgm/QcGJBgAMjwsGDoWKDwgTCAsQkISNDIsMFQ2KjRALiQ4EjZMLi4wSDBaEjQyLDBUNio0QC4kOBI2TC4mGDYYLigIKF4o4AEowgEIKM4BKMoBKOYBCChaKOABKNABCCjeASjcASjSAQgoxgEo5gEoXggo4AEowgEozgEIKMoBKOYBKF4IKOABKNABKN4BCCjcASjSASjGAQgo5gEoXijgAQgo0AEo3gEo3AEIKNIBKMYBKOYBCCh+KNIBKMgBSCh6IhgCFD4oGBgCEjwmNBgSGD4oJkQkGBgCMDw6NBg4OpwGBjg60Q+LEDQYAgAYABgaCBpcGlwaXggaXBpcGl4IGlwaXBpeCBqAARrEARrCAQgaxAEaygEa2AEIGl4a5AEa6gEIGtwBGugBGtIBCBraARrKARpeCBrQARrKARrYAQga4AEaygEa5AEIGuYBGl4a3gEIGsQBGtQBGsoBCBrGARroARqmAQga4AEa5AEaygEIGsIBGsgBGmQcHBgaUhAAHDQcAgAcABwaCBpcGlwaXggaXBpcGl4IGoQBGoYBGmgIGoYBGmwaYAgaggEabBqIAQgahgEaigEahAEIGoIBGnAaaggajAEaiAEaggEIGmQaggEaYAgacBqCARpiCBqIARqKARqCAQgaZhpmGm4IGmoaYBpcThrUARrmARwYHBpEKBgYAgI8GigYKCAAGhoCBBgoGigSABgYAgYaKBhSKgAaUBoCCBoAGhhGHAIOFhZGFAIKJCwAShYULCwCDAwUABYsFFQYHBYOFgImCCASECoctQkAGBYcDhwCOgAWywoCGBwWDhYCQAAc5Q8CGBYcDhwCRgAWhw0AGBwWDhYCSgAc3xEAGBYcHB4aGCwYGK4BKugBWsYBuAJkUJ4C1APwAsICkgGGAaQBGOQC3AGAAYYBygLMA8YBJhgYAjI6NBg68xWtFiQQACQgACQSACQqAELNCBQawQY=", false)(1433, [], {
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
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent
    }
}, ["require", "getFavorites", "getWordProgress", "getFavoriteWords", "Page", "favoriteWords", "legacyWords", "data", "map", "word_id", "concat", "count", "lastStudied", "note", void 0, "setData", "Array", "isArray", "filter", "onShow", "Number", "currentTarget", "dataset", "index", "book_id", "group_id", "wx", "navigateTo", "url", "navigateToWord", "encodeURIComponent", "word", "chooseLegacy", "title", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/pages/phonics/vocab-list.js:";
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
