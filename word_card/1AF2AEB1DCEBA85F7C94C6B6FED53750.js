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
                var m = void 0;
                var j = b;
                var l = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 1:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 2:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 3:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                    break;
                                case 4:
                                    k[i[++j]] = {};
                                    break;
                                case 5:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 6:
                                    throw k[i[++j]];
                                    break;
                                case 7:
                                    k[i[++j]] = q;
                                    break;
                                case 8:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 10:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 11:
                                    l.push(j + i[++j]);
                                    break;
                                case 12:
                                    k[i[++j]] = m;
                                    break;
                                case 13:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 14:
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
                                case 15:
                                    l.pop();
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 17:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    return k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 25:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 26:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 27:
                                    return k[i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = k[i[++j]] % k[i[++j]];
                                    break;
                                case 29:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 30:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 32:
                                    k[i[++j]] = "";
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 34:
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 36:
                                    j += i[++j];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 38:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 39:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 41:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                    break;
                                case 43:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break
                            }
                        }
                    } catch (p) {
                        if (l.length > 0) {
                            f = j;
                            e = []
                        }
                        q = p;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(p, k, e) : p
                        }
                        j = l.pop();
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
__TENCENT_CHAOS_VM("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", false)(1291, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math
    },
    set Math(_Math) {
        Math = _Math
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent
    }
}, ["contentVersion", "themes", "phonicsWordId", "word", "meaning", "picture", void 0, "require", "module", "exports", "GROUP_SIZE", "getThemes", "findIndex", "id", "Math", "max", "length", "tone", "concat", "icon", "basicLabel", "extensionLabel", "appearance", "media", "source", "bookId", "groupId", "sound", "imageFailed", "decorate", "localPicture", "resumeKey", "getTheme", "includes", "encodeURIComponent", "practiceUrl"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG word_card/utils/theme-atlas.js:";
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
