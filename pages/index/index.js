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
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 7:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 8:
                                    return k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = q;
                                    break;
                                case 10:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 11:
                                    k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                    break;
                                case 12:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 13:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 14:
                                    k[i[++j]] = {};
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 16:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 17:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 18:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 19:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 21:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 24:
                                    k[i[++j]] = null;
                                    break;
                                case 25:
                                    o.push(j + i[++j]);
                                    break;
                                case 26:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 34:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 37:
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
                                case 38:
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
                                case 39:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 40:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 41:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 44:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 45:
                                    throw k[i[++j]];
                                    break;
                                case 46:
                                    j += i[++j];
                                    break;
                                case 47:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 48:
                                    k[i[++j]] = "";
                                    break;
                                case 49:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 50:
                                    o.pop();
                                    break;
                                case 51:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 52:
                                    k[i[++j]] = n;
                                    return k[i[++j]];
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
__TENCENT_CHAOS_VM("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", false)(319, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require
    },
    set require(_require) {
        require = _require
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp
    },
    set getApp(_getApp) {
        getApp = _getApp
    },
    get Page() {
        return registerHomePage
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
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise
    },
    set Promise(_Promise) {
        Promise = _Promise
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error
    },
    set Error(_Error) {
        Error = _Error
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
    }
}, ["require", "getApp", "request", "Page", "id", "title", "type", "appId", "path", "current", "subjects", "isAuto", "motto", "avatarUrl", "nickName", "userInfo", "hasUserInfo", "wx", "canIUse", "canIUseGetUserProfile", "canIUseNicknameComp", "data", "setData", "globalData", "console", "log", "systeminfo", "statusBarHeight", "loadPictureBookLink", "catch", void 0, "onLoad", "currentTarget", "dataset", "index", "MyNavigate", "openSubject", "pictureBookLink", "Promise", "resolve", "pictureBookRequest", "url", "method", "then", "Array", "isArray", "find", "String", "Error", "finally", null, "mark", "wrap", "prev", "next", "openingPictureBooks", "abrupt", "sent", "showToast", "icon", "finish", "stop", "openPictureBooks", "setTimeout", "onReady", "onShow", "onHide", "token", "onShareAppMessage", "query", "imageUrl", "onShareTimeline", "detail", "userInfo.avatarUrl", "onChooseAvatar", "value", "userInfo.nickName", "onInputChange", "getUserProfile", "desc", "success"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages/index/index.js:";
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
function registerHomePage(definition) {
    const recommendedApps = require("../recommended-apps");
    definition.data.subjects = definition.data.subjects.map(subject => {
        const app = recommendedApps.find(item => item.id === subject.id);
        return app ? { ...subject, appId: app.appId } : subject;
    });
    return Page(definition);
}

