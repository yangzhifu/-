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
                                    k[i[++j]] = "";
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]];
                                    return k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 6:
                                    k[i[++j]] = {};
                                    break;
                                case 7:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]] == k[i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 16:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 17:
                                    j += i[++j];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 19:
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
                                case 20:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]] < k[i[++j]];
                                    break;
                                case 22:
                                    m.pop();
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 24:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 25:
                                    m.push(j + i[++j]);
                                    break;
                                case 26:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 27:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 29:
                                    return k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = l;
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]] - 0;
                                    break;
                                case 35:
                                    k[i[++j]] = ++k[i[++j]];
                                    break;
                                case 36:
                                    k[i[++j]] = null;
                                    break;
                                case 37:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 39:
                                    k[i[++j]] = q;
                                    break;
                                case 40:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 42:
                                    throw k[i[++j]];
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
__TENCENT_CHAOS_VM("OBRAACAUFiCoA+YEFhICBBwUEi40HBQOJAA0HjYoADgiJgAQNiIQ/ASeDwwYIhY4ThAAWE4qWPYLFVJGGBZYAiJYAFgaTlgUFlgCJEBOWABYIFhcCkhATlhSPEhSREY0SABSSkgWOAIgYjw4KmRKYlBk7gqGAVBWDpIOUCDOAYwDNE4EGFwaTiJcUBSrAVgeHCwADBICNBwSFA4kADQeNigAOCImABA2IhCIA6oNCFg8ShhIRFhESCK2AjoiSEgSWEhEUFimDPQDHioIAB4UCAIcGggQBABSHgoWQAIgWBpATFZYBFBWuAnNATomHhQYAB4+PAACMj4qFlIsMkIUNDImJgQ0CAAYBAASBAIEQAQEPAQGFBgAGD4UNCo+Fj4SABQ+NFIWFDgUQAAgFCogtwTRAjAQABwAMBIAJAAmBhIcECKuCAQOEAAiMoYJLCL6AR4yGABSLBZCMjQWJiZSSEpELEhGSEhSSkgWOAIgYjw4KmRKYlBkiAffAiQSAgYSABIcAggILhIcHhwmAAoWLhIcFhwCCi4WHCYIJCYoHhyrAgIKEi4WHB4SJAAGMhIyHh4EAB4QBAIcGAoaHgAoIhQQAAIcGiIUOhwGEkQSOiImACKoCAIOHAAiFiICFCIAIgAUNhSAARTEARTCATYUxAEUygEU2AE2FF4U5AEU6gE2FNwBFOgBFNIBNhTaARTKARReNhTQARTKARTYATYU4AEUygEU5AE2FOYBFF4U3gE2FMQBFNQBFMoBNhTGARToARSmATYU4AEU5AEUygE2FMIBFMgBFGQ2FFwU1AEU5gEaFiIUDhIAFgwWPBQCGCIaAhZKHgIAGDYY0AEY6AEY6AE2GOABGOYBGHQ2GF4YXhjkATYYygEY5gEYXDYY7gEY8AEYXDYY4gEY4gEYXDYYxgEY3gEY2gE2GF4Y7AEY3gE2GNIBGMYBGMoBNhheGM4BGMoBNhjoARjsARjeATYY0gEYxgEYygE2GH4Y2gEYygE2GMgBGNIBGMIBNhjSARjIARh6NhiaARj0ARjWATYY7gEYmgEY1AE2GMYBGGIYmgE2GNQBGJoBGGY2GJoBGIwBGHA2GPABGJoBGIgBNhiCARjwARiaATYYiAEYogEYZjYYmgEYiAEYqgEgGHoOHgAYECIaHhAWFCIOJAAWJBYCGhYAFiICHCgUHgIeJgQQJBrlBQAQFB4aHhoCKCYCHB67CQQQFBoeQhYiFBQUSEgSWEhEUFjrBZEKUhgqIvcLPlg0QAQIThpAQFZYThRWVlBWlwvsAh4UCAAeLggCSiYADiYALkokAAQsBAAoBAIeBAQkLgIALgAuEgICCBwuEgoSHC4UUBLXDeMLTiJUIgAeNh62AR7eAR7EATYe1AEeygEexgE2HugBHkAengE2HsQBHtQBHsoBNh7GAR7oAR66ASQYAgYYABgiAg4IFhgiJCICEBgWIiICEggWGCIKIhYYHEAmHiI6JgYSIhIeHAgAUhAKFB4cFCYeUCa7AYMM1gEUbrIBHIoB3AEolANmjAOMAQZstAHYAzIO8gO8AZgCHjIkADoyAFxSIlxQFKcPow0=", false)(286, [], {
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
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object
    },
    set Object(_Object) {
        Object = _Object
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    }
}, ["Array", "isArray", "slice", "Object", "keys", "forEach", void 0, "prototype", "toString", "call", "require", "bgm", "game", "module", "exports", "getDefaultStaticAssets", "length", "String", "split", null, "getStaticAsset"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG config/static-assets.js:";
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
