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
                                    k[i[++j]] = k[i[++j]] - 0;
                                    break;
                                case 1:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 2:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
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
                                case 3:
                                    k[i[++j]] = n;
                                    break;
                                case 4:
                                    k[i[++j]] = {};
                                    break;
                                case 5:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 6:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 7:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 8:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 9:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 10:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 11:
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 12:
                                    k[i[++j]] = k[i[++j]] + i[++j];
                                    break;
                                case 13:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 14:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 15:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 16:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 17:
                                    j += i[++j];
                                    break;
                                case 18:
                                    k[i[++j]] = k[i[++j]] <= k[i[++j]];
                                    break;
                                case 19:
                                    o.push(j + i[++j]);
                                    break;
                                case 20:
                                    k[i[++j]] = k[i[++j]] == k[i[++j]];
                                    break;
                                case 21:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = {};
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 22:
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 23:
                                    k[i[++j]] = "";
                                    break;
                                case 24:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 25:
                                    o.pop();
                                    break;
                                case 26:
                                    k[i[++j]] = q;
                                    break;
                                case 27:
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 28:
                                    k[i[++j]] = i[++j];
                                    break;
                                case 29:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 30:
                                    l = [];
                                    for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                    k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                    break;
                                case 31:
                                    k[i[++j]] = k[i[++j]] === k[i[++j]];
                                    break;
                                case 32:
                                    throw k[i[++j]];
                                    break;
                                case 33:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    k[i[++j]] = n;
                                    return k[i[++j]];
                                    break;
                                case 34:
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 35:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                    break;
                                case 36:
                                    k[i[++j]] = k[i[++j]] > k[i[++j]];
                                    break;
                                case 37:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 38:
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 39:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 40:
                                    k[i[++j]] = null;
                                    break;
                                case 41:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 42:
                                    k[i[++j]] = k[i[++j]] >= i[++j];
                                    break;
                                case 43:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    break;
                                case 44:
                                    k[i[++j]] = "";
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 45:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                    break;
                                case 46:
                                    k[i[++j]] = k[i[++j]].call(n);
                                    break;
                                case 47:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 48:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = !k[i[++j]];
                                    break;
                                case 49:
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 50:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                    break;
                                case 51:
                                    k[i[++j]] += String.fromCharCode(i[++j]);
                                    break;
                                case 52:
                                    k[i[++j]] = new k[i[++j]];
                                    break;
                                case 53:
                                    return k[i[++j]];
                                    break;
                                case 54:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 55:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    break;
                                case 56:
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                    break;
                                case 57:
                                    k[i[++j]] = k[i[++j]];
                                    k[i[++j]][i[++j]] = k[i[++j]];
                                    break;
                                case 58:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                    break;
                                case 59:
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 60:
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
                                case 61:
                                    k[i[++j]] = k[i[++j]] < k[i[++j]];
                                    break;
                                case 62:
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    k[i[++j]] = i[++j];
                                    k[i[++j]] = k[i[++j]];
                                    break;
                                case 63:
                                    k[i[++j]] = ++k[i[++j]];
                                    break;
                                case 64:
                                    k[i[++j]] = Array(i[++j]);
                                    k[i[++j]] = Array(i[++j]);
                                    break;
                                case 65:
                                    k[i[++j]][k[i[++j]]] = k[i[++j]];
                                    k[i[++j]] = k[i[++j]][i[++j]];
                                    break;
                                case 66:
                                    k[i[++j]] = k[i[++j]] > i[++j];
                                    break;
                                case 67:
                                    k[i[++j]] = k[i[++j]][k[i[++j]]];
                                    j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                    break;
                                case 68:
                                    k[i[++j]] = k[i[++j]] - i[++j];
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
__TENCENT_CHAOS_VM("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NF405AE06gE6NNwBNOgBNNIBOjTaATTKATReOjTQATTKATTYATo04AE0ygE05AE6NOYBNF40wgE6NOYBNPIBNNwBOjTGATSoATTeATo0jgE0ygE03AE6NMoBNOQBNMIBOjToATTeATTkATo0XDTUATTmAWIoHjQKMgAoVigCTCgAKC40OjSAATTEATTCATo0xAE0ygE02AE6NF405AE06gE6NNwBNOgBNNIBOjTaATTKATReOjTQATTKATTYATo04AE0ygE05AE6NOYBNF403gE6NMQBNNQBNMoBOjTGATToATSmATo04AE05AE0ygE6NMIBNMgBNGQ6NFw01AE05gFiHig0Ci4AHlYeAkweAB4uNDo0gAE0xAE0wgE6NMQBNMoBNNgBOjReNOQBNOoBOjTcATToATTSATo02gE0ygE0Xjo00AE0ygE02AE6NOABNMoBNOQBOjTmATReNMYBOjTkATTKATTCATo06AE0ygE0jAE6NN4BNOQBNJ4BOjTMATSSATToATo0ygE05AE0wgE6NOgBNN4BNOQBOjSQATTKATTYATo04AE0ygE05AE6NFw01AE05gFiKB40ChgAKFYoAkwoACguNDo0ggE0jAE0hAE6NIYBNGY0cDo0aDRuNIgBOjSGATSKATSEATo0ggE0cDRqOjSMATSGATRyOjSIATSCATRqOjRgNGg0YDo0bjRuNHA6NGg0ZjRuOjRqNGA0XGQ01AE05gEeKDQsIB5WHgJONCAeChwANFY0AlAeIDQKMAAeVh4CUjQgHgosADRWNAJMNAA0Lh46HoYBHmweigE6HoQBHowBHoQBOh5uHmweiAE6HoYBHooBHoQBOh6CAR5wHmo6HowBHoIBHmA6HnAeiAEecjoeZh5uHmI6HnAeZB5gOh5qHmYebjoeah5gHlxkHtQBHuYBKDQeCiIAKFYoAkwoACguHjoeiAEeiAEeigE6HmYecB5mOh5mHmAeiAE6HoYBHooBHoQBOh6CAR5wHmo6HowBHoQBHoQBOh5wHmoeigE6HoQBHmYebjoeaB5qHmo6HmgeZh5uOh5qHmAeXGQe1AEe5gE0KB5WHgJUKDQeChQAKGwoAlYoACgeAlh4FBwwFC4sMiQiEiY0ySQCUigeNAY0ajRWLAJIxgFyLEzGAfQBlywangGIA4ACzgLUAgJiFrAD3gHAA+wDzgJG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", false)(1402, [], {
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
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array
    },
    set Array(_Array) {
        Array = _Array
    },
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set
    },
    set Set(_Set) {
        Set = _Set
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number
    },
    set Number(_Number) {
        Number = _Number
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
    }
}, ["Array", "from", "word", "Set", "forEach", "toLowerCase", "add", void 0, "spans", "s", "value", "Number", "isInteger", "start", "end", "length", "slice", "join", "text", "n", "done", "f", "e", "map", "has", "active", "letters", "meanings", "meaning", "images", "find", "RegExp", "test", "image", null, "audio", "url", "audioURL", "require", "getPool", "decodeId", "classroomUrl", "createPlayer", "module", "exports", "kind", "group", "item", "examples", "loading", "error", "playing", "playingWord", "previous", "next", "exampleNote", "data", "_ticket", "_visible", "id", "_pool", "_player", "wx", "setData", "selectItem", "redirectTo", "onLoad", "_reload", "loadExamples", "onShow", "stop", "findIndex", "label", "replace", "writingFailed", "pageScrollTo", "scrollTop", "duration", "setNavigationBarTitle", "concat", "title", "currentTarget", "dataset", "changeItem", "mark", "wrap", "prev", "getLetterExamples", "sent", "getSoundExamples", "isArray", "items", "Error", "has_more", "abrupt", "filter", "String", "catch", "play", "playSound", "index", "word_id", "playWord", "imageError", "writingError", "navigateTo", "focus", "practice", "onHide", "onUnload", "path", "onShareAppMessage"], function h(c, e, d) {
    if (!a(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG utils/classroom-detail.js:";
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
