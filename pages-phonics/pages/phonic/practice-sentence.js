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
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 5:
                                    j += i[++j];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 11:
                                    k[i[++j]] = {};
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]] - k[i[++j]];
                                    break;
                                case 15:
                                    o.pop();
                                    break;
                                case 16:
                                    k[i[++j]] = null;
                                    break;
                                case 17:
                                    return k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]] <= i[++j];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]].call(l);
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 23:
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
                                case 24:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 27:
                                    k[i[++j]] = "";
                                    break;
                                case 28:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 31:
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
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    break;
                                case 36:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]] >= i[++j];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 42:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 43:
                                    throw k[i[++j]];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 45:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 46:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 47:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 48:
                                    k[i[++j]] = q;
                                    break;
                                case 49:
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 51:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 52:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 53:
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 54:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 55:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 57:
                                    o.push(j + i[++j]);
                                    break;
                                case 58:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 59:
                                    k[i[++j]] = l;
                                    break;
                                case 60:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 61:
                                    k[i[++j]] = k[i[++j]] / k[i[++j]];
                                    break;
                                case 62:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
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
__TENCENT_CHAOS_VM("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", false)(150, [], {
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
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp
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
    get getCurrentPages() {
        return "undefined" == typeof getCurrentPages ? void 0 : getCurrentPages
    },
    set getCurrentPages(_getCurrentPages) {
        getCurrentPages = _getCurrentPages
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout
    }
}, ["length", "Math", "floor", "random", void 0, "slice", "min", .6, "require", "getWord", "createAudioController", "playAudio", "safeDestroy", "normalizeWordList", "Page", "title", "phonic", "cards", null, "targetWord", "roundIndex", "correctCount", "total", "combo", "stars", "phase", "feedback", "monsterMood", "revealTr", "playing", "cardW", "cardH", "hudStars", "resultStars", "sparks", "confettis", "data", "decodeURIComponent", "phonics", "replace", "RegExp", "words", "allWords", "_gameSeq", "gameWords", "setData", "map", "onLoad", "player", "_sfxCtx", "wx", "createInnerAudioContext", "loop", "obeyMuteSwitch", "measureStage", "onReady", "clearTimers", "stop", "destroy", "onUnload", "createSelectorQuery", "select", "boundingClientRect", "width", "height", "round", .42, "max", .66, .2, .28, .16, "slots", "x", "y", "initCards", "exec", "id", "concat", "key", "word", "richWord", "colorIndex", "homeX", "homeY", "eaten", "shake", "pickNextTarget", "filter", "playSfx", "find", "_currentFailed", "playTarget", "mp3_splitWord", "replayAudio", "src", "play", "detail", "source", "currentTarget", "dataset", "onCardChange", "findIndex", "left", "top", .3, .5, "right", "bottom", "snapBack", "handleCorrect", "handleWrong", "onCardDrop", "tr", "playFeedback", "autoNextTimer", "setTimeout", "wrongTimer", "restart", "getCurrentPages", "navigateBack", "delta", "goback", "clearTimeout", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/pages/phonic/practice-sentence.js:";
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
