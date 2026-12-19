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
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 1:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 2:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 3:
                                    return l[j[++k]];
                                    break;
                                case 4:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 5:
                                    l[j[++k]] = m;
                                    break;
                                case 6:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 7:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 8:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 9:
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
                                    break;
                                case 10:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 11:
                                    throw l[j[++k]];
                                    break;
                                case 12:
                                    l[j[++k]] = l[j[++k]] + j[++k];
                                    break;
                                case 13:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = m;
                                    return l[j[++k]];
                                    break;
                                case 14:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = j[++k];
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 15:
                                    l[j[++k]] = "";
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 16:
                                    l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                    break;
                                case 17:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 18:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 19:
                                    l[j[++k]] = "";
                                    break;
                                case 20:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 21:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break;
                                case 22:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = {};
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 23:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 24:
                                    p.pop();
                                    break;
                                case 25:
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 26:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 27:
                                    l[j[++k]] = r;
                                    break;
                                case 28:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]]);
                                    break;
                                case 29:
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 30:
                                    l[j[++k]] = null;
                                    break;
                                case 31:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 32:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 33:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 34:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 35:
                                    l[j[++k]] = l[j[++k]].call(m);
                                    break;
                                case 36:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = !l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 37:
                                    l[j[++k]] = Array(j[++k]);
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 38:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 39:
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
                                    } catch (v) {}
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 40:
                                    l[j[++k]] = l[j[++k]].call(m, l[j[++k]], l[j[++k]]);
                                    break;
                                case 41:
                                    k += j[++k];
                                    break;
                                case 42:
                                    l[j[++k]] = {};
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 43:
                                    l[j[++k]] = l[j[++k]] > j[++k];
                                    break;
                                case 44:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 45:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 46:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 47:
                                    l[j[++k]] = null;
                                    l[j[++k]] = l[j[++k]];
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 48:
                                    l[j[++k]] = l[j[++k]] + l[j[++k]];
                                    break;
                                case 49:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 50:
                                    l[j[++k]] = {};
                                    break;
                                case 51:
                                    p.push(k + j[++k]);
                                    break;
                                case 52:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 53:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 54:
                                    l[j[++k]] = j[++k];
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
__TENCENT_CHAOS_VM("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", false)(3456, [], {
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
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object
    },
    set Object(_Object) {
        Object = _Object
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent
    }
}, ["require", "createAudioSession", "yinbiaolist", "map", "text", "replace", "RegExp", "label", void 0, "Page", "currenttab", "currentyinbiao", "id", "yinbiaotab", "yinbiaosrcid", "continuous", "data", "_hidden", "onLoad", "onShow", "currentTarget", "dataset", "Object", "prototype", "hasOwnProperty", "call", "stopAudio", "setData", "yinbiaotabBar", "Number", "idx", "_gone", "playAudio", "audioPath", "src", "yinbiaoPlay", null, "_earTimer", "clearTimeout", "_session", "stop", "length", "wx", "audio", "obeyMuteSwitch", "markReady", "showToast", "title", "icon", "onEnded", "onError", "onPlay", "play", "setTimeout", "yinbiaoArrPlay", "navigateTo", "concat", "encodeURIComponent", "url", "openAnalysis", "goGame", "goMonster", "onHide", "onUnload", "path", "onShareAppMessage"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-yinbiao/pages/yinbiao48/yinbiao48.js:";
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
