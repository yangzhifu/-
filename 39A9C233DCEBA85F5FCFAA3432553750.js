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
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 1:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = o;
                                    return l[j[++k]];
                                    break;
                                case 2:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 3:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 4:
                                    l[j[++k]] = "";
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 5:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 6:
                                    k += j[++k];
                                    break;
                                case 7:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 8:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 9:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 10:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 11:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 12:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 13:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 14:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    k += j[++k];
                                    break;
                                case 15:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 16:
                                    l[j[++k]] = l[j[++k]] === j[++k];
                                    break;
                                case 17:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 18:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 19:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 20:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                    break;
                                case 21:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 22:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 23:
                                    l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                    break;
                                case 24:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 25:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break;
                                case 26:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = "";
                                    break;
                                case 27:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 28:
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 29:
                                    l[j[++k]] = j[++k];
                                    break;
                                case 30:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 31:
                                    l[j[++k]] = l[j[++k]] > l[j[++k]];
                                    break;
                                case 32:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 33:
                                    l[j[++k]] = l[j[++k]] < l[j[++k]];
                                    break;
                                case 34:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = {};
                                    break;
                                case 35:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 36:
                                    l[j[++k]] = new l[j[++k]](l[j[++k]], l[j[++k]]);
                                    break;
                                case 37:
                                    l[j[++k]] = "";
                                    break;
                                case 38:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 39:
                                    l[j[++k]] = o;
                                    break;
                                case 40:
                                    l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                    break;
                                case 41:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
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
                                    break;
                                case 42:
                                    return l[j[++k]];
                                    break;
                                case 43:
                                    p.pop();
                                    break;
                                case 44:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 45:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = j[++k];
                                    break;
                                case 46:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 47:
                                    l[j[++k]] = l[j[++k]] + l[j[++k]];
                                    break;
                                case 48:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 49:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 50:
                                    l[j[++k]] = {};
                                    break;
                                case 51:
                                    l[j[++k]] = l[j[++k]] + j[++k];
                                    break;
                                case 52:
                                    l[j[++k]] = l[j[++k]] > j[++k];
                                    break;
                                case 53:
                                    p.push(k + j[++k]);
                                    break;
                                case 54:
                                    l[j[++k]] = Array(j[++k]);
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 55:
                                    l[j[++k]] = null;
                                    break;
                                case 56:
                                    throw l[j[++k]];
                                    break;
                                case 57:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 58:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = !l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 59:
                                    m = [];
                                    for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                    l[j[++k]] = l[j[++k]].apply(l[j[++k]], m);
                                    break;
                                case 60:
                                    l[j[++k]] = l[j[++k]].call(o);
                                    break;
                                case 61:
                                    l[j[++k]] = r;
                                    break;
                                case 62:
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
                                case 63:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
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
__TENCENT_CHAOS_VM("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", false)(1153, [], {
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
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    }
}, ["source_type", "RegExp", "test", "reader_url", void 0, "require", "exampleAudioContext", "_exampleWx", "createInnerAudioContext", "_exampleRange", "seekPending", "start", "seek", "onCanplay", "onPlay", "onTimeUpdate", "end", "currentTime", "stopExampleAudio", "onEnded", "onError", "_gone", "_hidden", "showToast", "title", "icon", "ensureExampleAudio", "_exampleRequest", null, "stop", "data", "playingExampleId", "setData", "mark", "wrap", "prev", "next", "abrupt", "examples", "Number", "currentTarget", "dataset", "index", "audio_url", "point_id", "_exampleApp", "ensurePermissionConfig", "catch", "globalData", "isAuto", "includes", "permissionConfigStatus", "stopAutoPlay", "Math", "max", "start_time", "end_time", "startTime", "src", "play", "playExample", "navigateTo", "url", "openExampleReader", "module", "exports", "String", "trim", "replace", "Array", "isArray", "filter", "english", "map", "concat", "length", "push", "slice", "text", "highlight", "exec", "parts", "decorateExamples", "exampleMethods"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/textbook-examples.js:";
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
