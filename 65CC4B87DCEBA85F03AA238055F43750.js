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
                                    j += i[++j];
                                    break;
                                case 1:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 2:
                                    k[i[++j]] = n;
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 6:
                                    throw k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 9:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 10:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 11:
                                    o.push(j + i[++j]);
                                    break;
                                case 12:
                                    o.pop();
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 16:
                                    k[i[++j]] = "";
                                    break;
                                case 17:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 20:
                                    k[i[++j]] = null;
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 22:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 24:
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
                                case 25:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = {};
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]] == k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 33:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]] / k[i[++j]];
                                    break;
                                case 36:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 37:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 38:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 41:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 42:
                                    k[i[++j]] = q;
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 44:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 47:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 48:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 49:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 50:
                                    return k[i[++j]];
                                    break;
                                case 51:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 52:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 53:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 54:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]][i[++j]];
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
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 57:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 58:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 59:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 60:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 61:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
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
__TENCENT_CHAOS_VM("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", false)(6092, [], {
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
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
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
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    }
}, ["require", "module", "exports", "difficultyKey", "scopeLabel", "key", "label", "symbol", "description", "returnLabel", "isLoading", "loadError", "words", "tiles", "matched", "unitTitle", "modeLabel", "difficulty", "difficultyName", "difficultyOptions", "difficultyMenuOpen", "phase", "totalPairs", "matchedPairs", "progressPercent", "round", "rounds", "rows", "hint", "soundEnabled", "data", "length", void 0, "options", "_version", "wx", "getStorageSync", "find", "setData", "source", "setNavigationBarTitle", "title", "audio", "createInnerAudioContext", "onError", "_hidden", "_gone", "showToast", "icon", "loadUnitWords", "onLoad", "mark", "wrap", "prev", "next", "_loadTicket", "loadWords", "sent", "abrupt", "restartGame", "catch", "message", "stop", null, "retry", "toggleDifficulty", "closeDifficulty", "currentTarget", "dataset", "level", "setStorageSync", "onSelectDifficulty", "clearPending", "game", "create", "Math", "random", "total", "slice", "mode", "filter", "kind", "map", "entry", "emptyMessage", "render", "clearTimeout", "_pairTimer", "_pending", "_first", "_locked", "x", "y", "floor", "layer", "index", "empty", "isBlocked", "blocked", "state", "long", "veryLong", "concat", "position", "Number", "canMatch", "playFeedback", "setTimeout", "queue", "removePair", "onTapCard", "String", "id", "sound", "src", "play", "readMatched", "toggleSound", "onShow", "apply", "onHide", "destroy", "onUnload", "noop", "navigateBack", "returnPath", "redirectTo", "url", "fail", "goBack", "sharePath", "path", "onShareAppMessage"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/match-page.js:";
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
