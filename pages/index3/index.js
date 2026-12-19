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
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 2:
                                    m.push(j + i[++j]);
                                    break;
                                case 3:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 4:
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 6:
                                    k[i[++j]] = "";
                                    break;
                                case 7:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 9:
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
                                case 10:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 11:
                                    k[i[++j]] = q;
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 14:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 16:
                                    k[i[++j]] = {};
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 18:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 19:
                                    return k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 27:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 29:
                                    throw k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 32:
                                    j += i[++j];
                                    break;
                                case 33:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]].call(l);
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 37:
                                    m.pop();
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
__TENCENT_CHAOS_VM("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", false)(6, [], {
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp
    },
    set getApp(_getApp) {
        getApp = _getApp
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page
    },
    set Page(_Page) {
        Page = _Page
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console
    },
    set console(_console) {
        console = _console
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
    }
}, ["getApp", "Page", "isAuto", "motto", "avatarUrl", "nickName", "userInfo", "hasUserInfo", "wx", "canIUse", "canIUseGetUserProfile", "canIUseNicknameComp", "data", "setData", "globalData", "console", "log", "systeminfo", "statusBarHeight", void 0, "onLoad", "setTimeout", "onReady", "onShow", "onHide", "title", "token", "path", "onShareAppMessage", "query", "imageUrl", "onShareTimeline", "detail", "userInfo.avatarUrl", "onChooseAvatar", "value", "userInfo.nickName", "onInputChange", "getUserProfile", "desc", "success"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages/index3/index.js:";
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
