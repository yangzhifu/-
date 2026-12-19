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
                                    o.push(j + i[++j]);
                                    break;
                                case 1:
                                    k[i[++j]] = l;
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = null;
                                    break;
                                case 11:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 14:
                                    j += i[++j];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 19:
                                    k[i[++j]] = {};
                                    break;
                                case 20:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 23:
                                    o.pop();
                                    break;
                                case 24:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 30:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 32:
                                    return k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]] <= i[++j];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]] >= i[++j];
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 45:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]] - k[i[++j]];
                                    break;
                                case 47:
                                    k[i[++j]] = q;
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 49:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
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
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 51:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 52:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 53:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 54:
                                    k[i[++j]] = "";
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 57:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    k[i[++j]] = l;
                                    break;
                                case 58:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 59:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 60:
                                    throw k[i[++j]];
                                    break;
                                case 61:
                                    k[i[++j]] = k[i[++j]] / k[i[++j]];
                                    break;
                                case 62:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 63:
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
__TENCENT_CHAOS_VM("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", false)(5983, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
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
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    }
}, ["length", "Math", "floor", "random", void 0, "slice", "min", .6, "require", "dyy", "syy", "qzfy", "qtfy", "Page", "group", "groupName", "cards", null, "targetWord", "roundIndex", "correctCount", "total", "combo", "stars", "phase", "feedback", "monsterMood", "revealText", "playing", "cardW", "cardH", "hudStars", "resultStars", "sparks", "confettis", "data", "yinbiaolist", "allList", "_gameSeq", "gameWords", "setData", "map", "onLoad", "player", "wx", "createInnerAudioContext", "onEnded", "onError", "_sfxCtx", "loop", "obeyMuteSwitch", "measureStage", "onReady", "clearTimers", "stop", "destroy", "onUnload", "createSelectorQuery", "select", "boundingClientRect", "width", "height", "round", .42, "max", .66, .2, .28, .16, "slots", "x", "y", "initCards", "exec", "id", "concat", "key", "src", "text", "colorIndex", "homeX", "homeY", "eaten", "shake", "pickNextTarget", "filter", "playSfx", "find", "_currentFailed", "playTarget", "audioPath", "play", "replayAudio", "detail", "source", "currentTarget", "dataset", "onCardChange", "findIndex", "left", "top", .3, .5, "right", "bottom", "snapBack", "handleCorrect", "handleWrong", "onCardDrop", "playFeedback", "autoNextTimer", "setTimeout", "wrongTimer", "restart", "navigateBack", "goback", "clearTimeout", "title", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-yinbiao/pages/yinbiaotingli/yinbiaotingli.js:";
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
