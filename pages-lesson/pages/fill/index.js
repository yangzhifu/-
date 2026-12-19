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
                var p = void 0;
                var j = b;
                var l = [];
                var q, m, n, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                                case 0:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]][i[++j]];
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
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 2:
                                    k[i[++j]] = q;
                                    break;
                                case 3:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 4:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 5:
                                    l.pop();
                                    break;
                                case 6:
                                    l.push(j + i[++j]);
                                    break;
                                case 7:
                                    k[i[++j]] = p;
                                    break;
                                case 8:
                                    j += i[++j];
                                    break;
                                case 9:
                                    k[i[++j]] = {};
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = "";
                                    break;
                                case 11:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 12:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 14:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 15:
                                    return k[i[++j]];
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]].call(p, k[i[++j]]);
                                    break;
                                case 17:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 18:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 19:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 21:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    return k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 24:
                                    k[i[++j]] = "";
                                    break;
                                case 25:
                                    throw k[i[++j]];
                                    break;
                                case 26:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 27:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break
                            }
                        }
                    } catch (o) {
                        if (l.length > 0) {
                            f = j;
                            e = []
                        }
                        q = o;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(o, k, e) : o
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
__TENCENT_CHAOS_VM("LiQIAC4YBAAuIAQCCB4KKBQYACYCBigUJigmIAAWAggQJhYsFigUJBAWLhICEBomKBIYNhwmKDACFBACEi4sEDYu4A3MChQiAgAiACIUKhRcFFwUXioUXBRcFF4qFFwUXBReKhSCARSGARRuKhRgFGAUigEqFHIUaBSIASoUhgEUigEUhAEqFIIBFHAUaioUjAEUhgEUggEqFGIUbBRsKhRsFHIUZioUZBRyFIIBKhRoFGYUbioUahRgFFwGFNQBFOYBIBgiFBYQABgUGAIAGAAYFCoUXBRcFF4qFFwUXBReKhRcFFwUXioUiAEUggEUggEqFHAUggEUjAEqFHAUahSIASoUhgEUigEUhAEqFIIBFHAUaioUjAEUhAEUhgEqFIYBFIoBFIYBKhRuFHAUZCoUhgEUcBSEASoUaBRmFG4qFGoUYBRcBhTUARTmASAiGBQWHAAiFCICACIAIhQqFFwUXBReKhRcFFwUXioUXBRcFF4qFIYBFGwUigEqFIQBFIwBFIQBKhRuFGwUiAEqFIYBFIoBFIQBKhSCARRwFGoqFIwBFIIBFGAqFHAUiAEUcioUZhRuFGIqFHAUZBRgKhRqFGYUbioUahRgFFwGFNQBFOYBIBgiFBYSABgUGAIAGAAYFCoUXBRcFF4qFFwUXBReKhRcFFwUXioUZhRsFGoqFGYUbhRiKhSGARRiFIgBKhSGARSKARSEASoUggEUcBRqKhSMARRqFGAqFGYUahRiKhRyFIYBFGwqFGIUcBRoKhRqFGYUbioUahRgFFwGFNQBFOYBICIYFAgkIi4iAgIaIgAiEhQuGAIEIhYAJCAWGBQYIAIgAgYEHBAY/QgCFCAYAhgCFgISINYBBBQYIAIgAhwAGCICFCAYIBgkFCAaIhgOGB4YLhIIAAgcCjAUKhTuARTeARTkASoUyAEUxAEU3gEGFN4BFNYBLhgCGBoiEhgAGBQiNhjYBNQBQgy0A4IBEADaAWjQApQB5AKuAoID0AKGA+QCZB6mAUKkARwQABwcABwSAAz+BAoQ4QkuLAgALigIAi4YBAAIJAooOhgAEgIMIjoSLhICDho8LBISNigcAhASAhAmLBI2JqIE8wouEgISGi4oEhg2MC4sMiI6PDYyMBgqGF4Y4AEYwgEqGM4BGMoBGOYBKhhaGNgBGMoBKhjmARjmARjeASoY3AEYXhjgASoYwgEYzgEYygEqGOYBGF4YzAEqGNIBGNgBGNgBKhheGNIBGNwBKhjIARjKARjwASoYfhjEARjeASoY3gEY1gEYvgEqGNIBGMgBGHouIgIaGhQYIhQeAhAsEh4eKh5MHuoBHtwBKh7SAR7oAR6+ASoe0gEeyAEeejQqFBgsHi4gAhoaHioiFCICEiwSIiIqIkwi6AEi8gEqIuABIsoBInoqIswBItIBItgBJiLYASwWHiosIhYYNjAuLDIiOjw2MjAWKhZeFuABFsIBKhbOARbKARbmASoWXhbuARbeASoW5AEWyAEWxAEqFt4BFt4BFtYBKhZeFtIBFtwBKhbIARbKARbwAR4WBCIyIhg2HCYoMAIUEAISLiwQNi6lAbkE", false)(679, [], {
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
    }
}, ["require", "Page", "unitTitleInNavigation", "loadWords", "getUnit", void 0, "getWord", "id", "book_id", "unit_id", "group_id", "loadDetail", "source", "concat", "sharePath"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-lesson/pages/fill/index.js:";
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
