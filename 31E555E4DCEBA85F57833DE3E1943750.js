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
                                    throw l[j[++k]];
                                    break;
                                case 1:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 2:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 3:
                                    l[j[++k]] = l[j[++k]] * l[j[++k]];
                                    break;
                                case 4:
                                    l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                    break;
                                case 5:
                                    l[j[++k]] = j[++k];
                                    break;
                                case 6:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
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
                                    l[j[++k]] = r;
                                    break;
                                case 9:
                                    l[j[++k]] = null;
                                    break;
                                case 10:
                                    l[j[++k]] = m;
                                    break;
                                case 11:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 12:
                                    return l[j[++k]];
                                    break;
                                case 13:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                    break;
                                case 14:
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
                                case 15:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 16:
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 17:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 18:
                                    p.pop();
                                    break;
                                case 19:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 20:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                    break;
                                case 21:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 22:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 23:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 24:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 25:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 26:
                                    l[j[++k]] = "";
                                    break;
                                case 27:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 28:
                                    l[j[++k]] = Array(j[++k]);
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 29:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]].call(m);
                                    break;
                                case 30:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = !l[j[++k]];
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 31:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 32:
                                    l[j[++k]] = l[j[++k]] > j[++k];
                                    break;
                                case 33:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 34:
                                    k += j[++k];
                                    break;
                                case 35:
                                    l[j[++k]] = a(l[j[++k]]);
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 36:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 37:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 38:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 39:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    k += j[++k];
                                    break;
                                case 40:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]] - 0;
                                    l[j[++k]] = ++l[j[++k]];
                                    break;
                                case 41:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 42:
                                    l[j[++k]] = {};
                                    break;
                                case 43:
                                    p.push(k + j[++k]);
                                    break;
                                case 44:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 45:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]] < l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 46:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break;
                                case 47:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = !l[j[++k]];
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 48:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 49:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 50:
                                    l[j[++k]] = j[++k];
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    l[j[++k]] = j[++k];
                                    break;
                                case 51:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 52:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 53:
                                    l[j[++k]] = m;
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
__TENCENT_CHAOS_VM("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", false)(1657, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object
    },
    set Object(_Object) {
        Object = _Object
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    }
}, ["destroy", void 0, "createInnerAudioContext", "onCanplay", "audio", "markReady", "stop", null, "length", "Math", "random", "Object", "prototype", "hasOwnProperty", "call", "obeyMuteSwitch", "volume", .6, "onEnded", "onError", "src", "floor", "play", "require", "map", "concat", "correct", "wrong", "module", "exports", "createAudioSession", "createFeedbackPlayer", "_feedbackHidden", "_feedbackDisposed", "playFeedback", "_answerFeedbackPlayer", "stopFeedback", "Array", "onShow", "apply", "onHide", "onUnload", "withFeedback"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/feedback-audio.js:";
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
