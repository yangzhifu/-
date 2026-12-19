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
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]] = -k[i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 3:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 5:
                                    m.pop();
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 10:
                                    j += i[++j];
                                    break;
                                case 11:
                                    k[i[++j]] = "";
                                    break;
                                case 12:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = q;
                                    break;
                                case 16:
                                    k[i[++j]] = {};
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 21:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    return k[i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 23:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 25:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 27:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 28:
                                    m.push(j + i[++j]);
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 31:
                                    throw k[i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 37:
                                    return k[i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]] = i[++j] - k[i[++j]];
                                    break;
                                case 39:
                                    k[i[++j]] = l;
                                    return k[i[++j]];
                                    break;
                                case 40:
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
                                case 41:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 43:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 44:
                                    k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 46:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 47:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 48:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 49:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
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
__TENCENT_CHAOS_VM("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IhwaBjIAIigiAhAaHCIGLgAaKBoCEiIcGgYYACIoIgIUIgAiVBosAiQgFjwgAhY0ACg0LhYgKCgCGBYgLhYoICgCGi4WKCAoAhxgIAIANCAuFig0NAIeMigALhY0KCgCIDI0AC4WKDQ0AiIyKAAkFjQoLhosFhYCSFAEEhAs5xUCLhoWLCwCTFACMhaFDwAuGiwWFgJOUAIYLI8VAC4aFiwsAlZQAi4W0gMCLhosFhYCYFACJCy9FAIuGhYsLAJmUAAWjQsALhosFhYCalAALJMcACQaFiw6HiIaThoaKFQCUC5KVChUAlI0LlQoVAJYLjRUBiQALg4uSAAoVAIkNAZUKCICIDI0IhwiLjI8IigsAiQiBlQoVAIYMiJUKFQCKCIyVBZUYi4iMlQGGgAuKC4CWlQ8LlAEGiQu7RwEYiJUPC4SECIoIgJcLgYiYCICAlQiXjJUEAAyMmJGLgYyAjIiXkYyEABGRlZGjRqvESIUCAAgCAIkBABUGhACPi4aEBQmAkYOECQAKBgCQhIQGFYSzRuPGhYcFOsPDBAIADAEABIKKCYCUBoQJigmAlIUGiYoJgJUGhQmEiAaKBoCPCYGGlQaFAIWXCoCLCoaFCxCKCYGGhowACgmAkosBiZYKBosIE4sLA==", false)(1059, [], {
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
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set
    },
    set Set(_Set) {
        Set = _Set
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    }
}, ["length", "Math", "floor", "random", void 0, "require", "getSightWord", "createAudioController", "playAudio", "safeDestroy", "Page", "paused", "word", "word_mp3", "checking", "btns", "pwords", "sentence_list", "data", "decodeURIComponent", "split", "Set", "filter", "has", "slice", "max", "size", "concat", "Array", "from", "setData", "sentence", "map", "sentence_mp3", "fileID", "sen_mp3", "onLoad", "player", "onReady", "onUnload", "currentTarget", "dataset", "src", "playsound", "ch", "findIndex", "playFeedback", "join", "onSel", "title", "path", "onShareAppMessage", "query", "onShareTimeline"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/pages/sight/practice.js:";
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
