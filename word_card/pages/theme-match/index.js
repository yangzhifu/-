var e = require("../../../@babel/runtime/helpers/objectSpread2"), t = require("../../A5D215B4DCEBA85FC3B47DB3E3D53750.js"), r = require("../../1AF2AEB1DCEBA85F7C94C6B6FED53750.js"), a = require("../../../65CC4B87DCEBA85F03AA238055F43750.js"), i = function(e) {
    return "extension" === e.stage ? "extension" : "basic";
}, c = function(e) {
    return t.getTheme(e.theme) ? "/word_card/pages/list/index?theme=".concat(encodeURIComponent(e.theme), "&stage=").concat(i(e)) : "/word_card/pages/home/index";
};

Page(a({
    scopeLabel: "分类",
    returnLabel: "返回图鉴",
    difficultyKey: "themeMatchDifficultyV1",
    emptyMessage: "这个分类暂时没有可配对的词义",
    loadWords: function(a) {
        var c = t.getTheme(a.theme);
        if (!c) throw Error("没有找到这个主题，请返回图鉴重新选择。");
        var n = i(a), o = r.appearance(c.id);
        return {
            title: "".concat(c.title, " · ").concat("basic" === n ? o.basicLabel : o.extensionLabel),
            words: t.getWords(c.id, {
                stage: n
            }).map(function(t, a) {
                return e(e({}, r.decorate(t, a, c.id)), {}, {
                    id: t.phonicsWordId
                });
            })
        };
    },
    sharePath: function(e, t) {
        var a = r.practiceUrl(e.theme, i(e), "match");
        return a ? "".concat(a, "&difficulty=").concat(t) : c(e);
    },
    returnPath: c
}));