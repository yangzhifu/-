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
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 2:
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
                                    } catch (t) {}
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] = "";
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    break;
                                case 8:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 14:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 16:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 17:
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 20:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 21:
                                    o.pop();
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 23:
                                    k[i[++j]] = {};
                                    break;
                                case 24:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 25:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 26:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 29:
                                    k[i[++j]] = null;
                                    break;
                                case 30:
                                    j += i[++j];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 39:
                                    return k[i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 42:
                                    throw k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = q;
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 45:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 46:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 47:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 48:
                                    o.push(j + i[++j]);
                                    break;
                                case 49:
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
                                case 50:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = "";
                                    break;
                                case 51:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 52:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 53:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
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
__TENCENT_CHAOS_VM("GBQCMhAYCoQBGBoUGEoYMAAUAjomhAEYFCCEAdwDoAJIKAJMKAAoFgJiJCIoFhYUAmgMJEIkXiTgASTCAUIkzgEkygEk5gFCJFokyAEk0gFCJMIBJNwBJMgBQiTqASReJOABQiTCASTOASTKAUIk5gEkXiTkAUIkygEkwgEkyAFCJMoBJOQBJF5CJNIBJNwBJMgBQiTKASTwASR+QiTSASTIASR6SBwCZCYkHBwCZiYcABw+LhwaTBwmJC5cFhQcHiIoFiIgICIgIEoUMAAYAigkKBQYGHACCGZkAhwQZFwYcBCEASgUGEYWAlhAGhZCCkyEAUAaQk6EARgmAkYmJAYmXBgsJDgQKhgiHh5KGggAMAQASi4EAiIEBEpYBAZKBAhKVgQKXgQMPL4gRhYCWEAaFkIKTIQBQBpCToQBSnAwABgCKCRIcBgYKAIIZjgAHBQ4KBgoFBQCCgwoXBgUKChIcBhEGAIySAIoSCgaGEhIAjQQGAQoGBpIGEoYLgBIAjYmcBhISkgwABQCGiY4SBRMKHAYOE4oGDgCNGYYBhoaOBg80B5KFggAFAJEJhoWFE4aShgIABICSiYaGBIcEhpOElIwCkgQAhgYBhAQAhYmFhgQIBbgI5YFGBgCWiYoGhg4GCgaThgYHAgAUiAKSBYCXCYcFhYCXiYyJhYIFgIUJjIWEiZSKgYOJgIoEComGBgoAhQoGBYSLAISDBZCFuQBFsoBFsIBMBbIATAW8gFoJhYSICbkF98EICSiGOYYGCwIAFISCkgWAlwoLBYWAl4mIigWCBYCHCgiFhooUh4aIB6lCJEGlgKqA9YB9gIylgKKAqIC4gLGApoCLtgBoAJApALYARRmUm4OEAJqHAYQEBgYAlw0NiYCXjQ0MgIcGjQyEho2JjRcEBg2IBwGECIsLEYQAkYcBhAQACYkHBAgJLoW/hYyGAoUehgUiwrIFjYQACAANhIALAA2KAAqAGCuEio8kAIiLCxEFAIyKAh2KCgaFCgoAlQmFBooZigCTBgUGihSdhhQXgAYShgwACgCOiZ2GCggdpsLBkooMAAYAigmFCgYLhhKZAIKXF4AGBACViZwXBBcGGRwdhQoGDzrC0gQAkYYBhAQAmwmHBgQYgAQjBUCTCQcGBAgJI8EwQIAEgocAjoeIAAUIAYcFCIUFGQcAgAcABwYQhhcGFwYXkIYXBhcGF5CGFwYXBheQhiAARjEARjCAUIYxAEYygEY2AFCGF4Y5AEY6gFCGNwBGOgBGNIBQhjaARjKARheQhjQARjKARjYAUIY4AEYygEY5AFCGOYBGF4YggFCGOQBGOQBGMIBQhjyARjSARjcAUIYxgEY2AEY6gFCGMgBGMoBGOYBPhocGGQYAgAYABgcQhxcHFwcXkIcXBxcHF5CHFwcXBxeQhyAARzEARzCAUIcxAEcygEc2AFCHF4c5AEc6gFCHNwBHOgBHNIBQhzaARzKARxeQhzQARzKARzYAUIc4AEcygEc5AFCHOYBHF4c5AFCHMoBHM4BHMoBQhzcARzKARzkAUIcwgEc6AEc3gFCHOQBHKQBHOoBQhzcARzoARzSATAc2gEKHMoBIhgcEAAiZCICACIAIhxCHFwcXBxeQhxcHFwcXkIcXBxcHF5CHIABHMQBHMIBQhzEARzKARzYAUIcXhzkARzqAUIc3AEc6AEc0gFCHNoBHMoBHF5CHNABHMoBHNgBQhzgARzKARzkAUIc5gEcXhzeAUIcxAEc1AEcygFCHMYBHOgBHKYBQhzgARzkARzKAUIcwgEcyAEcZD4YIhxQIAAYZBgCABgAGBxCHFwcXBxeQhxcHFwcXkIcXBxcHF5CHIABHMQBHMIBQhzEARzKARzYAUIcXhzkARzqAUIc3AEc6AEc0gFCHNoBHMoBHF5CHNABHMoBHNgBQhzgARzKARzkAUIc5gEcXhzCAUIc5gEc8gEc3AFCHMYBHKgBHN4BQhyOARzKARzcAUIcygEc5AEcwgFCHOgBHN4BHOQBPiIYHFASACJkIgIAIgAiHEIcXBxcHF5CHFwcXBxeQhxgHHIcbEIccByEARxmQhyEARxsHIgBQhyGARyKARyEAUIcggEccBxqQhyMARxsHIwBQhxgHIoBHIgBQhyEARyEARxiQhxqHIwBHIQBQhxkHGYcbkIcahxgHFwwHNQBChzmARgiHCwAGGQYAgAYABgcQhxcHFwcXkIcXBxcHF5CHGgcjAEciAFCHGAcbBxqQhxoHGAciAFCHIYBHIoBHIQBQhyCARxwHGpCHIwBHGQcckIchAEcbBxgQhyIARxoHG5CHIgBHIIBHIwBQhxkHGYcbkIcahxgHFwwHNQBMBzmARYiGBwcAgIYIhxQKAAYZBgCABgAGBxCHFwcXBxeQhxcHFwcXkIcbhxwHGxCHIIBHG4cjAFCHIwBHGgciAFCHIYBHIoBHIQBQhyCARxwHGpCHIwBHGIcigFCHGAchgEcYkIcbhyMARxmQhxiHIIBHIoBQhxkHGYcbkIcahxgHFwwHNQBMBzmARYiGBwcAgQYIhxQKgAYDhgCBhgAGBwYIgIYNBQWAghmLgAcJi4oFBYmJgIKDBYoFCYWFgIOOiYoFBYmJgIQEhYAKBQmFhYCEhImACgUFiYmAhQMFkIWwgEW2AEW2AEoFCYWFgIWGhQWLigcIhQUAiJiACL8DQIoHBQiIgIsYgIqFPABACgcIhQUAh5iChIQLCAoItAFACgcFCIiAmBiABSDFQIoHCIUFAJqYgAi/RMCKBwUIiICbmIAFPkVACgcIhQUAnBiACKfEAAaHBQiPiQYHCIcHFYcVBwyKAQ4eig4hg2QDmQYAjw4GhgYQhjkARjKARjoAUIY6gEY5AEY3AFMcDgaGE5wBhwEACYKFBwAXi4UUiwuSC4CJC4ALhQCJiYSLBQ+FC4SSBICJBIAEi4CGiYgBi4+LhIgaCoULiAqpAzQCzY0ABwAEiAASiYEADYEAkokBAQoBAYGIgQIMgouJgBeFC4ELgIwKhQuDjYkNBwoIiAuvRsCOho2GAIWCAIsAhYALCwIUBYCLAIsChYELCwMUBYGLFAYABZaCC4yGhgWKhROFkgmAkYWBiYmAhQmMhYmYgAmlRoCTCQyFiZcGCwkOBAqGCIeHgguAhwWJC4SFlIgEiAgwReTFjIYDCh6GCiBGpwEMigIFHooFLEW8RYuJAguAhwWJC4SFlIgEiAgiRjbFkoSCAAaAkQmFhIaThYSKgBKGAQAHgQCShYEBCYEBhgSBAhSGgpQKgAGSiAYABAeAF4sEAQQAi4uLBAKHioWJhIQ8wMATBQuLBA+ECAUXhQQThRKGAgAEAQASiwQABYQAC4SLBoWEhguEjQWKAJEEhQEDCBCIOYBIN4BIOoBQiDkASDGASDKAUIgvgEg4AEg3gFCINIBINwBIOgBMCDmAVAUACAMIEIg5gEg3gEg6gFCIOQBIMYBIMoBQiC+ASDKASDaAUIg4AEg6AEg8gFQFAIgSCACQCoUICACQiYcGCBMICoUHBoWKCBqICwaEhZOIEpwAjJIAjQmGBpIFHoYGnAYMhgAcHoYcMkgjQgMKEIoygEo3AEoyAFoGHooIBi5Hk9KGCIAcAISJjgYcAQYAj4oOBgCShiJAwJMFCg4GFJqFFBYABRKFDAAGAJGGChYABRqKBQYKEooMAAYAigmFCgYLhhKOAIOSEoAGHJKADQQZCIALFxyEGQuZC4QSnICSHhWABhEIgA+IHhEGhByIGogSFxkEBoYOCBKLAISIFgAGhhwIEogAhBwIgBIVAIQOHAgcAIUJhA4cGIAZL0hAkxcEDhkKBggXDoCFAxcQlzCAVzYAVzYAVwYcFxqFCgYSBgCTBgAGBQCTiYoGBQuFEpcAlJwIgBkIAJQZHAgIDAgQEBwZCBKIFYAZCIAPhAgZEBkcBBcFFxkaigYFBgUAjQQKApqKBoUKDzbBBggCABSFgpKFAIaHgIcJiQgHlIaJCgGFCQkAh4mFAYkOBoUBiIUFCIiIgg4AjgoGjg4KFAiAChKKDAAcAI6JhgocBw4GCA40SS3DVgSFiASILUhhyAOLgIoFAYuLkogAhYSAiomKCwSXC4gKCoUBi4iIiIycAYYenAY8QWpCg==", false)(648, [], {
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
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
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
}, ["require", "bookName", "getProgress", "Page", "loading", "error", null, "book", "chapters", "pages", "filter", "resumePage", "data", "_id", "id", "load", void 0, "onLoad", "String", "bookId", "setData", "pageId", "onShow", "mark", "wrap", "prev", "next", "getBook", "sent", "_gone", "abrupt", "map", "includes", "status", "ready", "_pages", "name", "parent_id", "wx", "setNavigationBarTitle", "series", "title", "catch", "message", "finish", "stop", "currentTarget", "dataset", "filterPages", "navigateTo", "concat", "encodeURIComponent", "url", "openPage", "find", "startReading", "onUnload"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-diandu/pages/book/index.js:";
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
