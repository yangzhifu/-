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
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 1:
                                    k[i[++j]] = {};
                                    break;
                                case 2:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 3:
                                    throw k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 7:
                                    l.push(j + i[++j]);
                                    break;
                                case 8:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 9:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 10:
                                    k[i[++j]] = "";
                                    break;
                                case 11:
                                    j += i[++j];
                                    break;
                                case 12:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 14:
                                    k[i[++j]] = m;
                                    return k[i[++j]];
                                    break;
                                case 15:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                    break;
                                case 17:
                                    l.pop();
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]][i[++j]];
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
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                    break;
                                case 20:
                                    k[i[++j]] = q;
                                    break;
                                case 21:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 22:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 26:
                                    return k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 28:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 30:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break
                            }
                        }
                    } catch (p) {
                        if (l.length > 0) {
                            f = j;
                            e = []
                        }
                        q = p;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(p, k, e) : p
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
__TENCENT_CHAOS_VM("ACgCACgAKBQYEhhcGFwYXhIYXBhcGF4SGFwYXBheEhiAARjEARjCARIYxAEYygEY2AESGF4Y5AEY6gESGNwBGOgBGNIBEhjaARjKARheEhjQARjKARjYARIY4AEYygEY5AESGOYBGF4Y5gESGNgBGNIBGMYBEhjKARjIARioARIY3gEYggEY5AESGOQBGMIBGPIBJiYoGAwQACYAJgIAJgAmFBgSGFwYXBheEhhcGFwYXhIYbhhkGIwBEhhmGGgYggESGIQBGGQYiAESGIYBGIoBGIQBEhiCARhwGGoSGIwBGGIYaBIYchhqGGQSGGQYhAEYahIYbhhsGIYBEhhmGGYYbhIYahhgGFwQGNQBEBjmASYoJhgAGAICJigYDB4AJgImNhgCKAQsHAA8KAAcHE4oAhwEJhgoKAQYBDwYABwctgEYAhwEJigYGAYoBDwoABwciAIoAhwEJhgoKAgYBDwYABwc5AIYAhwEJigYGAooAgwoABwyJhgoDBIAJgAmAgQmACY4KBgCCDgcKgIGGCAAMhwqIDIoGBwkHAIYBh4QEhioAgIoHBgkGAIqABz0AgIoGBwkHAIwABjEBgAoHBgkGAI0ABwYACgYHCYUJigcKCgwFgo4EhgCLBQQEhCmARDSARDOARIQ0AEQ6AEQQBIQrgEQ3gEQ5AESEMgBEEAQsOsEEhCi4gQQmq8EEK7IAhAQ0KEEMhIYEC4QAjIUGDISEBg0EpwB7AKgA4QChAPiArQCuAEi7gLAApwDFNABsALoAswC4gIuQiAAKkgCSkJIFtgDLEYCFuQGKCgGKAoUCAA6BAAKMgQCIAQEMDYKADgCCjgAOAA8AgxGFDweRpoGURgQABgeABgSAA5hIhbrCC4qCAAwFAoAEAIaKCoQABACHCYoEAAQAh4oJhAwGigAKAIgKAAoABACIiYoEDgQFgIoFCwSLF4s4AEswgESLM4BLMoBLOYBEixaLOABLNABEizeASzcASzSARIsxgEs5gEsXhIs4AEswgEszgESLMoBLOYBLF4SLOYBLNIBLM4BEizQASzoASxeEizmASzSASzOARIs0AEs6AEsfhIs7gEs3gEs5AEQLMgBECx6ACICJBIsIgAiAiYiACImLiIaOiISLC4yEBYiOh4mKBAcEBAsSAQgQiZKSDAiQipCAEgiQjAcSCpIAkIiSDAwQgBCAhJIBkI4QiQCBgA8AhQeRDwaPB5EHDAyQiQ8OjRIBkIcQkIwHAo4GBoCLBQSEhKmARLSARLOARIS0AES6AESQBISrgES3gES5AESEsgBEkASsOsEEhKi4gQSmq8EEq7IAhAS0KEEMhgaEi4SAi4UGhIaXhrgARrCARIazgEaygEa5gESGloa4AEa0AESGt4BGtwBGtIBEhrGARrmARpeEhrgARrCARrOARIaygEa5gEaXhIa5gEa0gEazgESGtABGugBGl4SGtgBGtIBGuYBEBroATIYEho0GCY8OEYwEDwAPAIOPAA8AEgCECQ8SC5IOgA6QiQ8SAhEQiYyAABCIABKQhAeSu0D2wc=", false)(552, [], {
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
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object
    },
    set Object(_Object) {
        Object = _Object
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
}, ["require", "aljson", "Page", "dataList", "data", "Number", "type", "Object", "keys", "setData", "slice", void 0, "onLoad", "currentTarget", "dataset", "word", "wx", "navigateTo", "concat", "encodeURIComponent", "url", "handleItemClick", "title", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/pages/sight/list.js:";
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
