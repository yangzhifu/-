var t = require("../../../@babel/runtime/helpers/objectSpread2"), e = require("../../A5D215B4DCEBA85FC3B47DB3E3D53750.js"), a = require("../../1AF2AEB1DCEBA85F7C94C6B6FED53750.js"), i = require("../../4D13E442DCEBA85F2B758C458AE53750.js");

Page({
    data: {
        title: "",
        themeId: "",
        stage: "basic",
        stageLabel: "",
        count: 0,
        icon: "",
        tone: "",
        themeError: ""
    },
    onLoad: function() {
        var i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, s = e.getTheme(i.theme), r = "extension" === i.stage ? "extension" : "basic";
        if (this.setData({
            themeId: s ? s.id : "",
            stage: r
        }), s) {
            var o = a.appearance(s.id);
            this._words = e.getWords(s.id, {
                stage: r
            }), this.setData(t(t({}, o), {}, {
                title: s.title,
                count: this._words.length,
                stageLabel: "basic" === r ? o.basicLabel : o.extensionLabel
            })), this.startPreload();
        } else this.setData({
            themeError: "没有找到这个主题，请返回图鉴重新选择。"
        });
    },
    startGame: function(t) {
        var e = t.currentTarget.dataset.mode, i = a.practiceUrl(this.data.themeId, this.data.stage, e);
        !this.data.themeError && this.data.count && i && wx.navigateTo({
            url: i
        });
    },
    backToAtlas: function() {
        var t = this;
        wx.navigateBack({
            fail: function() {
                return wx.redirectTo({
                    url: t.data.themeId ? "/word_card/pages/list/index?theme=".concat(encodeURIComponent(t.data.themeId), "&stage=").concat(t.data.stage) : "/word_card/pages/home/index"
                });
            }
        });
    },
    startPreload: function() {
        this._gone || this._hidden || this._preload || !this._words || (this._preload = i.preload(this._words));
    },
    stopPreload: function() {
        this._preload && this._preload.cancel(), this._preload = null;
    },
    onShow: function() {
        this._hidden = !1, this.startPreload();
    },
    onHide: function() {
        this._hidden = !0, this.stopPreload();
    },
    onUnload: function() {
        this._gone = !0, this.stopPreload();
    }
});