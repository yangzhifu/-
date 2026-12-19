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
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 2:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 5:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = q;
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 9:
                                    j += i[++j];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 14:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = !k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 17:
                                    o.push(j + i[++j]);
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 20:
                                    return k[i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = null;
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]] / k[i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 26:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 29:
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
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 31:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 32:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]] === i[++j];
                                    break;
                                case 36:
                                    k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 39:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 40:
                                    throw k[i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]] = {};
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = "";
                                    break;
                                case 44:
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 45:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 46:
                                    k[i[++j]] = l;
                                    break;
                                case 47:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 48:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 49:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 51:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 52:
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
                                    } catch (u) {}
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 53:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 54:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 57:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 58:
                                    o.pop();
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
__TENCENT_CHAOS_VM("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", false)(1925, [], {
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
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
    },
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set
    },
    set Set(_Set) {
        Set = _Set
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
    }
}, ["require", "getPool", "createRounds", "groupNames", "decodeId", "classroomUrl", "createPlayer", "module", "exports", "kind", "group", "title", "roundIndex", "total", "percent", "choices", "answer", "selected", "wrong", "answered", "done", "correct", "playing", "hint", "data", "length", void 0, "_visible", "_pool", "_focus", "focus", "_player", "wx", "setData", "concat", "restart", "redirectTo", "url", "onLoad", "cancelAdvance", "stop", "stopFeedback", "_rounds", "Math", "random", "showRound", "map", "label", "replace", "RegExp", "target", "id", "round", "replay", "play", "audio", "currentTarget", "dataset", "some", "playFeedback", "scheduleAdvance", "Set", "choose", "clearTimeout", "_advanceTimer", null, "setTimeout", "next", "navigateBack", "fail", "goList", "onShow", "onHide", "onUnload", "path", "onShareAppMessage"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/classroom-practice.js:";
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
