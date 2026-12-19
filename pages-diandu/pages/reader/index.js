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
                                    k[i[++j]] = k[i[++j]] < i[++j];
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = null;
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 4:
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 5:
                                    o.push(j + i[++j]);
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]] > k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = n;
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]] >= i[++j];
                                    break;
                                case 11:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 13:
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
                                case 14:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]] === i[++j];
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 25:
                                    k[i[++j]] = null;
                                    break;
                                case 26:
                                    k[i[++j]] = "";
                                    break;
                                case 27:
                                    return k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 29:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 30:
                                    k[i[++j]] = -k[i[++j]];
                                    break;
                                case 31:
                                    j += i[++j];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 36:
                                    k[i[++j]] = {};
                                    break;
                                case 37:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 38:
                                    o.pop();
                                    break;
                                case 39:
                                    k[i[++j]] = new k[i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]] = k[i[++j]] + k[i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]] < k[i[++j]];
                                    break;
                                case 42:
                                    throw k[i[++j]];
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]] - k[i[++j]];
                                    break;
                                case 46:
                                    k[i[++j]] = q;
                                    break;
                                case 47:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 48:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(n, l);
                                    break;
                                case 49:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 50:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 51:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 52:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 53:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 54:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 56:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 57:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 58:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 59:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 60:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 61:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 62:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 63:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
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
__TENCENT_CHAOS_VM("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", false)(1777, [], {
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
        return "undefined" == typeof Page ? void 0 : Page
    },
    set Page(_Page) {
        Page = _Page
    },
    get Map() {
        return "undefined" == typeof Map ? void 0 : Map
    },
    set Map(_Map) {
        Map = _Map
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx
    },
    set wx(_wx) {
        wx = _wx
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String
    },
    set String(_String) {
        String = _String
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date
    },
    set Date(_Date) {
        Date = _Date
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
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent
    }
}, ["require", "normalizePage", "pickAudio", "buildDetails", "fitPaper", "createPlayer", "saveProgress", "recordingID", "getApp", "Page", "loading", "error", null, "page", "points", "currentIndex", "current", "translationVisible", "toolsX", "toolsY", "toolsStyle", "toolsDragging", "playing", "playingLanguage", "continuous", "playbackRate", "language", "showChinese", "showBorder", "sheet", "detailTab", "detailScrollTop", "detailLoading", "detailError", "words", "analysis", "pronunciation", "details", "expandedWord", "expandedSections", "wordPlayingId", "followTarget", "rule", "ruleLoading", "ruleError", "rulePlayingId", "bookPages", "pagesLoading", "pagesError", "imageError", "paperStyle", "focusImage", "followVisible", "followRecordKey", "rates", "rateIndex", "data", "_pageID", "id", "_detailCache", "Map", "_entryPoint", "pageID", "point_id", "pointID", "player", "wx", "createInnerAudioContext", void 0, "getStorageSync", .5, .75, 1.25, 1.5, "indexOf", "setData", "loadPage", "onLoad", "_inactive", "onShow", "measurePaper", "onReady", "onToolsTouchCancel", "onResize", "_swipe", "stopAudio", "closeFollow", "onHide", "_gone", "_loadTicket", "_detailTicket", "onUnload", "mark", "wrap", "prev", "next", "abrupt", "_toolsBounds", "_ruleTicket", "_imageSize", "getPage", "sent", "setNavigationBarTitle", "concat", "book_title", "label", "title", "book_id", "String", "findIndex", "length", "selectAt", "catch", "message", "stop", "retryPage", "loadDetails", "get", "getPoint", "size", "delete", "keys", "value", "set", "retryDetails", "_playTicket", "ensurePermissionConfig", "includes", "globalData", "permissionConfigStatus", "Number", "isAuto", "showToast", "icon", "play", "playAt", "Date", "now", "_suppressPointTapUntil", "currentTarget", "dataset", "index", "tapPoint", "touches", "swipeScope", "scope", "clientX", "x", "clientY", "y", "time", "onSwipeStart", "Math", "abs", "onSwipeMove", "onSwipeCancel", "width", "height", "max", "positionFloatingTools", "isFinite", "layoutFloatingTools", "min", "_toolsDrag", "_suppressToolsTap", "_toolsActionHandled", "identifier", "left", "top", "toolAction", "action", "moved", "canMove", "onToolsTouchStart", "hypot", "onToolsTouchMove", "changedTouches", "activateFloatingTool", "onToolsTouchEnd", "openSettings", "openAnalysis", "tapFloatingSettings", "tapFloatingAnalysis", "nextPage", "previousPage", "nextSentence", "previousSentence", "onSwipeEnd", "changeSentence", "playWordAudio", "wordId", "playOriginal", "find", "audio", "persistSettings", "toggleLanguageAudio", "toggleContinuous", "previous_id", "next_id", "getBook", "pages", "map", "status", "ready", "openPages", "jumpPage", "openSentences", "section", "toggleDetailSection", "tab", "openDetails", "selectDetailTab", "closeSheet", "expandWord", "_ruleID", "items", "getRule", "openRule", "retryRule", "closeRule", "audio_url", "url", "playRuleAudio", "setStorageSync", "detail", "setRate", "changeRate", "changeLanguage", "toggleChinese", "toggleBorder", "pageId", "imageFailed", "imageLoaded", "createSelectorQuery", "_measureTicket", "in", "select", "boundingClientRect", "exec", "right", "nextTick", "toggleImageFocus", "showFollow", "openFollow", "RegExp", "test", "word", "english", "meaning", "chinese", "hasAudio", "openWordFollow", "canFollow", "_followTicket", "selectComponent", "openPanel", "closePanel", "followClosed", "followRecording", "noop", "encodeURIComponent", "path", "onShareAppMessage"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-diandu/pages/reader/index.js:";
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
