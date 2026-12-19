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
                var o = void 0;
                var j = b;
                var n = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 1:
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
                                    } catch (t) {}
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = null;
                                    break;
                                case 3:
                                    return k[i[++j]];
                                    break;
                                case 4:
                                    k[i[++j]] = {};
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]] >= k[i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 11:
                                    throw k[i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 13:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 14:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 15:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 17:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = "";
                                    break;
                                case 20:
                                    j += i[++j];
                                    break;
                                case 21:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]].call(o);
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 25:
                                    n.push(j + i[++j]);
                                    break;
                                case 26:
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
                                    break;
                                case 27:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 28:
                                    k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]] / k[i[++j]];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = q;
                                    break;
                                case 32:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]] > k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = k[i[++j]] * k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 36:
                                    k[i[++j]] = o;
                                    return k[i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                    break;
                                case 38:
                                    k[i[++j]] = k[i[++j]] - i[++j];
                                    break;
                                case 39:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 40:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 41:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 42:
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
                                    } catch (v) {}
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 43:
                                    n.pop();
                                    break
                            }
                        }
                    } catch (p) {
                        if (n.length > 0) {
                            f = j;
                            e = []
                        }
                        q = p;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(p, k, e) : p
                        }
                        j = n.pop();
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
__TENCENT_CHAOS_VM("SBYWGBwCBioYHBgoAggeKiggKB4qGCACBh4YHBgcAgoqHhwgKCoeDBIoSBAQGB4CGB4AHiYUUBTm3wQUouIEFNqSA1AU/JQDFOLkAhTKtAQ4Gh4UShggGgYYSCoqGBoCABoAGjwYAgIIHAIWAi4AEMgKAhwWEBwaGBxIHBw8EhQASiwSJAwgLEgqKjIYVihhPCwcACos4AkePhoWGkIeHCAqHhK8BAwgLEgqKk4S0A8AEBQAJAIgIhAkRCQSIgAiJgASAhwQIhJMEhAoDh4kEioenAieBlIkEjYeMk5Q0A86UiRQLlRSRBZSQFIuAFACDlQwIlJQMFAuAFICKgAkHABCAhIgJEIuVCBQUiAAIC4AUgIsUCBSIFRQIE5QAEZUUAZULFI+AFBSGi4AUAhQPFICBjxCLgAcUFJCGhgAUDxQGAAaOABQNAo4GDxKIlDaBAIaQABQAFAuAEICFFJQQjQCQEL+BAAQVFJQQgBCLgBSAhZQQlI0AkBS5gMCEFRQQlIAUi4AUAIaQlJQVAYcLkBQ1AEAVEJSUEQuAAAWAiI2AiQ2ADYYUAImEjZQTh4AGFACKFAAUABCHABSAh4kQlJKMlAkKjLVA8gCKh64BLoCPCwUACoslQXHBAAcFAAaAgYQHBoUGgIOICYcEBomSBYWAEIcAFICElBCUkZIUCpIyAOlAxImBAAUBAIaBAQAEiYAEAIcHBIQABAmABICHiAQEiog6wWmA0gQECRCCAAcABwAQjwwCAIkQggESgBKAEIkQggGIgAiAEIeLgAYADZAABI8BAA+BAI4BAQMEAosQjwASEI8QhwARkhCKkjuAu8BSCgoTjIAKKUGEhwIABAEACAQAAwaHCoatgHxCBIkCAAQBAAWBAISGgQEHAQGFAQICiYKLhAAPBIWADAgLhIqIFb7CDwQBAAsEhAAFhIGFhQWBAAkChQcFgAYHAQcDBIcGhYAHAwSGCoS4QrXAiwSGgAsEiokjwT1CEoYIBoGGE5QAkZSUAZSLBIaAB4SSCgoTiAAQh4cICoehQnbBNYBFG6yARiKAdwBKpQDRowDjAEGbLQB2AMyDvoDvAGYAiwSHAAsEgwgLEgqKipIe+kHJBQIABAAEAAUHh4AHAAMFgo0AhwUgwIAGh4AFAQUGhwAFAgUPBoCCDwiHgAcFBoiAiICEAIcGioCFCIaAhoCLAYeEBwigQUIFBoiBhRAJggAFAQAEgo8IBQAKiDFBsEN", false)(125, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module
    },
    set module(_module) {
        module = _module
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error
    },
    set Error(_Error) {
        Error = _Error
    }
}, ["module", "exports", null, "audio", "stop", "destroy", void 0, "playbackRate", "setRate", "url", "onEnded", "onError", "Error", "onTimeUpdate", "end_ms", "start_ms", "currentTime", "startTime", "Math", "max", "Number", "src", "play", "createPlayer"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-diandu/utils/audio-player.js:";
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
