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
                var o = void 0;
                var k = c;
                var p = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                                case 0:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 1:
                                    l[j[++k]] = -l[j[++k]];
                                    break;
                                case 2:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 3:
                                    l[j[++k]] = l[j[++k]] === j[++k];
                                    break;
                                case 4:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                    break;
                                case 5:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 6:
                                    l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                    break;
                                case 7:
                                    l[j[++k]] = l[j[++k]].call(o);
                                    break;
                                case 8:
                                    l[j[++k]] = l[j[++k]] >= j[++k];
                                    break;
                                case 9:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 10:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 11:
                                    l[j[++k]] = l[j[++k]] / l[j[++k]];
                                    break;
                                case 12:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 13:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 14:
                                    l[j[++k]][j[++k]] = l[j[++k]];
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
                                case 15:
                                    k += j[++k];
                                    break;
                                case 16:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = "";
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 17:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 18:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 19:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 20:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 21:
                                    l[j[++k]] = j[++k];
                                    break;
                                case 22:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 23:
                                    l[j[++k]] = "";
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 24:
                                    l[j[++k]] = l[j[++k]] > j[++k];
                                    break;
                                case 25:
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
                                case 26:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 27:
                                    p.pop();
                                    break;
                                case 28:
                                    l[j[++k]] = l[j[++k]] <= l[j[++k]];
                                    break;
                                case 29:
                                    l[j[++k]] = a(l[j[++k]]);
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 30:
                                    l[j[++k]] = l[j[++k]] + l[j[++k]];
                                    break;
                                case 31:
                                    l[j[++k]] = null;
                                    break;
                                case 32:
                                    l[j[++k]] = {};
                                    break;
                                case 33:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                    break;
                                case 34:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 35:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = "";
                                    break;
                                case 36:
                                    l[j[++k]] = o;
                                    break;
                                case 37:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 38:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                    break;
                                case 39:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 40:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 41:
                                    l[j[++k]] = l[j[++k]] + j[++k];
                                    break;
                                case 42:
                                    l[j[++k]] = l[j[++k]] - j[++k];
                                    break;
                                case 43:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 44:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]].call(o);
                                    break;
                                case 45:
                                    return l[j[++k]];
                                    break;
                                case 46:
                                    throw l[j[++k]];
                                    break;
                                case 47:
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
                                    } catch (w) {}
                                    l[j[++k]][j[++k]] = l[j[++k]];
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
                                    } catch (x) {}
                                    break;
                                case 48:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 49:
                                    l[j[++k]] = {};
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 50:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 51:
                                    l[j[++k]] = Array(j[++k]);
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 52:
                                    l[j[++k]] = l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 53:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 54:
                                    p.push(k + j[++k]);
                                    break;
                                case 55:
                                    l[j[++k]] = l[j[++k]] * l[j[++k]];
                                    break;
                                case 56:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 57:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 58:
                                    l[j[++k]] = r;
                                    break;
                                case 59:
                                    l[j[++k]] = l[j[++k]] in l[j[++k]];
                                    break;
                                case 60:
                                    l[j[++k]] = "";
                                    break;
                                case 61:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 62:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 63:
                                    l[j[++k]] = o;
                                    return l[j[++k]];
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
__TENCENT_CHAOS_VM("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", false)(5261, [], {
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
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise
    },
    set Promise(_Promise) {
        Promise = _Promise
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error
    },
    set Error(_Error) {
        Error = _Error
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    },
    get requirePlugin() {
        return "undefined" == typeof requirePlugin ? void 0 : requirePlugin
    },
    set requirePlugin(_requirePlugin) {
        requirePlugin = _requirePlugin
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
    }
}, ["String", "replace", "RegExp", "toLowerCase", "trim", void 0, "split", "filter", "Boolean", "length", "Array", "fill", "Math", "max", "call", "Promise", "wx", "getSetting", "authSetting", "authorize", "scope", "success", "showModal", "title", "content", "confirmText", "confirm", "openSetting", "Error", "fail", "require", null, "module", "exports", "buildTargetSentence", "targetSentence", "recognizedText", "targetWord", "overall", "level", "coverage", "order", "target", "char", "dims", "expectedText", "reduce", "forEach", "includes", "min", .55, .35, .1, .45, .25, .2, .8, "round", "scoreSpeech", "clearTimeout", "requirePlugin", "getRecordRecognitionManager", "Number", "duration", "lang", "then", "onStart", "result", "onStop", "text", "raw", "onError", "retcode", "concat", "msg", "setTimeout", "stop", "start", "message", "readOnce", "isReady", "createSpeechRecognizer", "ensureRecordAuth"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/speech-score.js:";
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
