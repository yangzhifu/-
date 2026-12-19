var e = require("../../../@babel/runtime/helpers/objectSpread2"), t = require("../../4BF30573DCEBA85F2D956D7464C53750.js"), r = require("../../A5D215B4DCEBA85FC3B47DB3E3D53750.js"), a = require("../../1AF2AEB1DCEBA85F7C94C6B6FED53750.js"), n = require("../../4D13E442DCEBA85F2B758C458AE53750.js"), i = require("../../../365371C1DCEBA85F503519C618453750.js"), o = function(e) {
    return "extension" === e.stage ? "extension" : "basic";
}, s = function(e) {
    return r.getTheme(e.theme) ? "/word_card/pages/list/index?theme=".concat(encodeURIComponent(e.theme), "&stage=").concat(o(e)) : "/word_card/pages/home/index";
}, u = i({
    returnLabel: "返回图鉴",
    emptyMessage: "这个分类暂时没有可练习的单词",
    loadWords: function(t) {
        var n = r.getTheme(t.theme);
        if (!n) throw Error("没有找到这个主题，请返回图鉴重新选择。");
        var i = o(t), s = a.appearance(n.id);
        return {
            title: "".concat(n.title, " · ").concat("basic" === i ? s.basicLabel : s.extensionLabel),
            words: r.getWords(n.id, {
                stage: i
            }).map(function(t, r) {
                var i = a.decorate(t, r, n.id);
                return e(e({}, i), {}, {
                    id: t.phonicsWordId,
                    img: i.picture
                });
            })
        };
    },
    loadDetail: function(e) {
        return n.getDetail(e);
    },
    sharePath: function(e) {
        return a.practiceUrl(e.theme, o(e), "spelling") || s(e);
    },
    returnPath: s
});

Page(e(e({}, u), {}, {
    data: e(e({}, u.data), {}, {
        customHeading: !0
    }),
    onLoad: function(e) {
        return this.setData({
            nav: t(wx)
        }), u.onLoad.call(this, e);
    },
    onResize: function() {
        this.setData({
            nav: t(wx)
        });
    }
}));