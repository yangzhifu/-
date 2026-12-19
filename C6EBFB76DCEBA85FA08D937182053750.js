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
                var o = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 1:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]] < k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = "";
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 7:
                                    throw k[i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 11:
                                    j += i[++j];
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]] === i[++j];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 14:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = null;
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]].call(l);
                                    break;
                                case 18:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 19:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 20:
                                    k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 22:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 23:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]] > k[i[++j]];
                                    break;
                                case 26:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    k[i[++j]] = !k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    m = [];
                                    for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                    k[i[++j]] = a(j + i[++j], m, d, g, h);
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
                                case 29:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = new k[i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]] == k[i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = -k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 35:
                                    k[i[++j]] = q;
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 40:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += i[++j];
                                    break;
                                case 41:
                                    return k[i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = {};
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 45:
                                    m = [];
                                    for (n = i[++j]; n > 0; n--) m.push(k[i[++j]]);
                                    k[i[++j]] = a(j + i[++j], m, d, g, h);
                                    try {
                                        Object.defineProperty(k[i[j - 1]], "length", {
                                            value: i[++j],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (u) {}
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 47:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 49:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 50:
                                    k[i[++j]] = l;
                                    break;
                                case 51:
                                    o.pop();
                                    break;
                                case 52:
                                    o.push(j + i[++j]);
                                    break;
                                case 53:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 54:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    return k[i[++j]];
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 56:
                                    k[i[++j]] = l;
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 57:
                                    k[i[++j]] = k[i[++j]] > i[++j];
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
__TENCENT_CHAOS_VM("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", false)(1117, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require
    },
    set require(_require) {
        require = _require
    },
    get Map() {
        return "undefined" == typeof Map ? void 0 : Map
    },
    set Map(_Map) {
        Map = _Map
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
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object
    },
    set Object(_Object) {
        Object = _Object
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp
    },
    set getApp(_getApp) {
        getApp = _getApp
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error
    },
    set Error(_Error) {
        Error = _Error
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date
    },
    set Date(_Date) {
        Date = _Date
    },
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON
    },
    set JSON(_JSON) {
        JSON = _JSON
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise
    },
    set Promise(_Promise) {
        Promise = _Promise
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    }
}, ["Array", "isArray", "map", "Object", "keys", "sort", void 0, "String", "getApp", "globalData", "ApiUrl", "trim", "replace", "RegExp", "toLowerCase", "test", "concat", "length", "url", "data", "then", "code", null, "Error", "message", "require", "request", "Map", "module", "exports", "letter", "getLetterExamples", "ipa", "page", "level", "getSoundExamples", "getSeries", "getBooks", "getUnits", "page_size", "getWords", "getCards", "Date", "now", "s", "value", "expiresAt", "delete", "n", "done", "f", "e", "JSON", "stringify", "get", "Promise", "resolve", "parse", "json", "word_id", "Number", "set", "getWord"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/phonics-api.js:";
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

const packagedAudio = {
    "https://english.cdn.nbuu.net/english/phonics/audio/91/9179_1b98b9.mp3": "/static/mp3/phonics/9179_1b98b9.mp3",
    "https://english.cdn.nbuu.net/english/phonics/audio/25/253_49f40e.mp3": "/static/mp3/phonics/253_49f40e.mp3"
};

function usePackagedAudio(value) {
    if (typeof value === "string") return packagedAudio[value] || value;
    if (Array.isArray(value)) return value.map(usePackagedAudio);
    if (value && typeof value === "object") {
        const result = {};
        Object.keys(value).forEach(key => { result[key] = usePackagedAudio(value[key]); });
        return result;
    }
    return value;
}

["getCards", "getWord"].forEach(name => {
    const request = module.exports[name];
    module.exports[name] = (...args) => request(...args).then(usePackagedAudio);
});
