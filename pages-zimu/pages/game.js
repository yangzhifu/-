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
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    k[i[++j]] = !k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 9:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]] - 0;
                                    break;
                                case 13:
                                    j += i[++j];
                                    break;
                                case 14:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 16:
                                    return k[i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]] > k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = {};
                                    break;
                                case 20:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 21:
                                    o.push(j + i[++j]);
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 23:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 26:
                                    o.pop();
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 29:
                                    k[i[++j]] = new k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = ++k[i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 33:
                                    k[i[++j]] = n;
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]] = "";
                                    break;
                                case 39:
                                    throw k[i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 44:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 45:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 47:
                                    k[i[++j]] = null;
                                    break;
                                case 48:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    break;
                                case 49:
                                    k[i[++j]] = delete k[i[++j]][k[i[++j]]];
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 51:
                                    k[i[++j]] = k[i[++j]] - k[i[++j]];
                                    break;
                                case 52:
                                    k[i[++j]] = k[i[++j]] == k[i[++j]];
                                    break;
                                case 53:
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
                                case 54:
                                    k[i[++j]] = k[i[++j]] / k[i[++j]];
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]] >= i[++j];
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 57:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 58:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 59:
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
                                case 60:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 61:
                                    k[i[++j]] = q;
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
__TENCENT_CHAOS_VM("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", false)(7421, [], {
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
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set
    },
    set Set(_Set) {
        Set = _Set
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date
    },
    set Date(_Date) {
        Date = _Date
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout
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
    }
}, ["require", "createLetterPlayer", "createFeedbackPlayer", "Page", "mode", "title", "subtitle", "color", "bg", "completed", "total", "percent", "done", "started", "paused", "hint", "feedbackKind", "audioError", "loading", "canvasError", "canvasHeight", "canvasWidth", "pageBottomPadding", "soundPlaying", "demonstrating", "resultTitle", "resultSubtitle", "resultCount", "resultUnit", "resultDuration", "nextTitle", "data", "length", void 0, "GAMES", "find", "id", "_player", "wx", "_feedbackPlayer", "_visible", "_timers", "Set", "_mode", "_elapsed", "_game", "createGame", "getWindowInfo", "getSystemInfoSync", "viewportLayout", "setData", "width", "height", "bottomPadding", "setNavigationBarTitle", "showShareMenu", "menus", "setHint", "sync", "onLoad", "initCanvas", "onReady", "_suspended", "invalidate", "onShow", "pauseClock", "_canvasTicket", "_needsResize", "stopAnimation", "clearTimers", "stop", "_effects", "_locked", "trace", "endTrace", "_touch", null, "_traceAttempt", "selected", "awaiting", "nextRound", "finish", "onHide", "_destroyed", "_canvas", "onUnload", "onResize", "createSelectorQuery", "select", "fields", "node", "size", "exec", "Math", "min", "pixelRatio", "heightFor", "WIDTH", "round", "_ctx", "getContext", "scale", "_viewWidth", "_hits", "animate", "canAnimate", "_frame", "drawFrame", "Date", "now", "_animationEpoch", "burst", "time", "feedback", "good", "_dirty", "_lastDraw", "requestAnimationFrame", "render", "cancelAnimationFrame", "setTimeout", "delete", "add", "later", "forEach", "clearTimeout", "clear", "_activeSince", "replaySound", "start", "target", "play", "end", "error", "listen", "match", "order", "touches", "changedTouches", "x", "y", "point", "canTouch", "hitTest", "cancelConnection", "choose", "value", "from", "connection", "stroke", "wrong", "tracePoint", "traceCoordinates", "touchStart", "correct", "touchMove", "hypot", "toUpperCase", "concat", "kind", "ids", "pop", "radius", "selectSeat", "touchEnd", "touchCancel", "max", "_rewarded", "read", "wins", "Number", "save", "floor", "findIndex", "restart", "createTrace", "clearTrace", "demo", "strokes", "DEMO_STROKE_MS", "demonstrate", "navigateBack", "delta", "redirectTo", "url", "fail", "backToGarden", "nextGame", "shareTitle", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-zimu/pages/game.js:";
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
