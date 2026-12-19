"use strict";
var t = require("../@babel/runtime/helpers/objectSpread2.js"),
    e = {
        statusBarHeight: 24,
        navHeight: 44,
        navRight: 106
    };
module.exports = function(i) {
    try {
        var a = i.getWindowInfo ? i.getWindowInfo() : i.getSystemInfoSync(),
            n = Number.isFinite(a.statusBarHeight) && a.statusBarHeight >= 0 ? a.statusBarHeight : e.statusBarHeight,
            r = i.getMenuButtonBoundingClientRect();
        return r && r.height && Number.isFinite(r.top) && Number.isFinite(r.left) ? {
            statusBarHeight: n,
            navHeight: Math.max(44, 2 * (r.top - n) + r.height),
            navRight: Math.max(100, a.windowWidth - r.left + 12)
        } : t(t({}, e), {}, {
            statusBarHeight: n
        })
    } catch (t) {
        return e
    }
};
