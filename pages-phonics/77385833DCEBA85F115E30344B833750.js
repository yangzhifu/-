var a = function(a) {
    return a && "undefined" != typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a
};
var __TENCENT_CHAOS_VM = function() {
    var b = function b(c, d, e) {
        var a = [],
            f = 0;
        while ((f++) < d) {
            a.push(c += e)
        }
        return a
    };
    var d = function d(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""),
            j = f.length,
            b, a, c = 0,
            e = 0,
            g = [];
        for (; e < j; e++) {
            a = h[f.charCodeAt(e)];
            ~a && (b = c % 4 ? 64 * b + a : a, (c++) % 4) ? g.push(255 & b >> (-2 * c & 6)) : 0
        }
        return g
    };
    var e = function e(a) {
        return a >> 1 ^ -(1 & a)
    };
    var c = function c(i) {
        var f = [];
        var g = new Int8Array(d(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var b = 127 & a;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 7;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 14;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= (127 & a) << 21;
            if (a >= 0) {
                f.push(e(b));
                continue
            }
            a = g[h++];
            b |= a << 28;
            f.push(e(b))
        }
        return f
    };
    var f = [];
    var g;
    var h = b(0, 43, 0).concat([62, 0, 62, 0, 63]).concat(b(51, 10, 1)).concat(b(0, 8, 0)).concat(b(0, 25, 1)).concat([0, 0, 0, 0, 63, 0]).concat(b(25, 26, 1));
    var i = c;
    return function h(c, d) {
        var j = i(c);
        var e, b;
        var b = function(c, d, e, h, i) {
            return function s() {
                var l = [e, h, d, this, arguments, s, j, 0];
                var q = void 0;
                var k = c;
                var o = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                                case 0:
                                    l[j[++k]] = l[j[++k]] === l[j[++k]];
                                    break;
                                case 1:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 2:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 3:
                                    l[j[++k]] = {};
                                    break;
                                case 4:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    m = [];
                                    for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                    l[j[++k]] = b(k + j[++k], m, e, h, i);
                                    try {
                                        Object.defineProperty(l[j[k - 1]], "length", {
                                            value: j[++k],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (u) {}
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break;
                                case 5:
                                    l[j[++k]][j[++k]] = l[j[++k]];
                                    break;
                                case 6:
                                    k += j[++k];
                                    break;
                                case 7:
                                    o.push(k + j[++k]);
                                    break;
                                case 8:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 9:
                                    l[j[++k]] = r;
                                    break;
                                case 10:
                                    m = [];
                                    for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                    l[j[++k]] = b(k + j[++k], m, e, h, i);
                                    try {
                                        Object.defineProperty(l[j[k - 1]], "length", {
                                            value: j[++k],
                                            configurable: true,
                                            writable: false,
                                            enumerable: false
                                        })
                                    } catch (v) {}
                                    break;
                                case 11:
                                    throw l[j[++k]];
                                    break;
                                case 12:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 13:
                                    l[j[++k]] = "";
                                    break;
                                case 14:
                                    l[j[++k]] = l[j[++k]];
                                    break;
                                case 15:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                    break;
                                case 16:
                                    l[j[++k]] = a(l[j[++k]]);
                                    break;
                                case 17:
                                    return l[j[++k]];
                                    break;
                                case 18:
                                    l[j[++k]] = !l[j[++k]];
                                    break;
                                case 19:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    break;
                                case 20:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                    break;
                                case 21:
                                    l[j[++k]] = l[j[++k]];
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 22:
                                    l[j[++k]] = l[j[++k]].call(q);
                                    break;
                                case 23:
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 24:
                                    l[j[++k]] = j[++k];
                                    break;
                                case 25:
                                    l[j[++k]] = Array(j[++k]);
                                    break;
                                case 26:
                                    l[j[++k]] = l[j[++k]] == l[j[++k]];
                                    break;
                                case 27:
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    l[j[++k]] += String.fromCharCode(j[++k]);
                                    break;
                                case 28:
                                    k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                    break;
                                case 29:
                                    l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                    break;
                                case 30:
                                    l[j[++k]] = q;
                                    return l[j[++k]];
                                    break;
                                case 31:
                                    o.pop();
                                    break;
                                case 32:
                                    l[j[++k]] = l[j[++k]][j[++k]];
                                    l[j[++k]] = l[j[++k]][l[j[++k]]];
                                    break;
                                case 33:
                                    l[j[++k]][l[j[++k]]] = l[j[++k]];
                                    break
                            }
                        }
                    } catch (p) {
                        if (o.length > 0) {
                            g = k;
                            f = []
                        }
                        r = p;
                        f.push(k);
                        if (0 === o.length) {
                            throw i ? i(p, l, f) : p
                        }
                        k = o.pop();
                        f.pop()
                    }
                }
            }
        };
        return d ? e : b
    }
}();

function a(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b)
    }
    return b instanceof a
}
__TENCENT_CHAOS_VM("OCyWAr4BEiAcGiAO0gMmIAIYIAAgEgIaLiQgEhoSNhLCARLqARLIATYS0gES3gESQDYSyAESygES5gE2EugBEuQBEt4BNhLyARJAEswBNhLCARLSARLYASgYJCASGj48HBwOlwFAEgIWICYSAiIgJj48HBw8GBgYJggAKioKJjWWAxgaGAAsFBo8FhYOmgI+DKADGB4IAAQqCAIgCiosHiz4ApECQBICEBweEgASHCo4Er4BwAIYGAgAMhAAChAAGBwiCiYYAgQYABgkAgYeEhgkJBIYHCAkGCQCCDASACQYEhwSGEIgJBhAGAIKJCAYFAIQGGYAOhIkIBgcEiAiEnpMgAGiAowBgAIIyAKCArgDkAMargO8ARISFhJAEgISHB4SAiwcHjwYGBIaFho8FhYYGAQAGhI2EswBEuoBEtwBNhLGARLoARLSARAS3gEQEtwBGBAYACAaEDQUEho4FIkDUTwcHAQcAhAsKkIeHCo8GBgqLCos9wLPAyYaAgAaABoYAgIGHAgWAg4AEIMDAhwWEAgQAhQAFtcDBBwQFggWAhwAEJ8EAhwWEEIaGBw8HBw=", false)(118, [], {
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
    get console() {
        return "undefined" == typeof console ? void 0 : console
    },
    set console(_console) {
        console = _console
    }
}, ["module", "exports", "wx", "createInnerAudioContext", "autoplay", "onEnded", void 0, "createAudioController", "src", "play", "playAudio", "destroy", "console", "warn", "safeDestroy"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-phonics/utils/audio.js:";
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
