"use strict";
var e = require("../../../@babel/runtime/helpers/defineProperty");
require("../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
    i = require("../../../@babel/runtime/helpers/objectSpread2"),
    r = require("../../../@babel/runtime/helpers/asyncToGenerator"),
    n = require("../../../544E1AD2DCEBA85F322872D593753750.js"),
    a = require("../../../C6EBFB76DCEBA85FA08D937182053750.js"),
    o = require("../../../AC700E94DCEBA85FCA16669329A43750.js").toCard,
    s = require("../../../31E555E4DCEBA85F57833DE3E1943750.js").createAudioSession;
Page({
    data: {
        current: null,
        index: 0,
        total: 0,
        revealed: !1,
        showWord: !1,
        showImage: !1,
        loading: !1,
        error: "",
        audioFailed: !1,
        playing: !1,
        known: 0,
        again: 0,
        skipped: 0
    },
    onLoad: function() {
        this.round = n.reviewRound(n.getWords()), this.setData({
            total: this.round.length
        }), this.showCard(0)
    },
    showCard: function(e) {
        this.stopAudio();
        var t = this.round[e] || null;
        this.setData({
            index: e,
            current: t,
            revealed: !1,
            showWord: !1,
            showImage: !1,
            error: "",
            loading: !1,
            audioFailed: !1
        }), t && !t.meaning && this.loadMeaning()
    },
    loadMeaning: function() {
        var e = this;
        return r(t().mark((function r() {
            var n, s, d, u, h, c, l;
            return t().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                    case 0:
                        if (n = e.data, s = n.current, d = n.loading, s && !d) {
                            t.next = 1;
                            break
                        }
                        return t.abrupt("return");
                    case 1:
                        return u = function() {
                            return !e._gone && e.data.current && e.data.current.id === s.id
                        }, e.setData({
                            loading: !0,
                            error: ""
                        }), t.prev = 2, h = s.book_id && s.unit_id ? {
                            book_id: s.book_id,
                            group_id: s.unit_id
                        } : {}, t.next = 3, a.getWord(s.id, h);
                    case 3:
                        if (c = t.sent, u()) {
                            t.next = 4;
                            break
                        }
                        return t.abrupt("return");
                    case 4:
                        if ((l = o(c, s.book_id, s.unit_id)).meaning.trim()) {
                            t.next = 5;
                            break
                        }
                        throw new Error("这个词暂缺释义");
                    case 5:
                        e.setData({
                            loading: !1,
                            current: i(i({}, s), {}, {
                                meaning: l.meaning,
                                phonetic: l.phonetic || s.phonetic,
                                sound: l.sound || s.sound,
                                img: l.img || s.img
                            })
                        }), t.next = 7;
                        break;
                    case 6:
                        t.prev = 6, t.catch(2), u() && e.setData({
                            loading: !1,
                            error: "词义暂时无法加载"
                        });
                    case 7:
                    case "end":
                        return t.stop()
                }
            }), r, null, [
                [2, 6]
            ])
        })))()
    },
    playWord: function() {
        var e = this,
            t = this.data.current;
        if (t && t.sound) {
            if (this.session) return this.stopAudio();
            var i = this.session = s(wx),
                r = i.audio;
            r.onEnded((function() {
                e.session === i && e.stopAudio()
            })), r.onError((function() {
                i.markReady(), e.session === i && (e.stopAudio(), e.setData({
                    audioFailed: !0,
                    showWord: !0
                }), wx.showToast({
                    title: "发音暂时无法播放",
                    icon: "none"
                }))
            })), this.setData({
                playing: !0
            }), r.src = t.sound, r.play()
        }
    },
    stopAudio: function() {
        var e = this.session;
        this.session = null, e && e.stop(), this.data.playing && !this._gone && this.setData({
            playing: !1
        })
    },
    wordHint: function() {
        this.setData({
            showWord: !0
        })
    },
    pictureHint: function() {
        this.setData({
            showImage: !0
        })
    },
    imageError: function() {
        this.setData({
            "current.img": "",
            showImage: !1,
            showWord: !0
        })
    },
    reveal: function() {
        this.data.current && this.data.current.meaning && this.setData({
            revealed: !0
        })
    },
    grade: function(t) {
        var i = this.data,
            r = i.current,
            a = i.revealed,
            o = i.index,
            s = t.currentTarget.dataset,
            d = s.id,
            u = s.result;
        if (r && a && Number(d) === r.id && ["known", "again"].includes(u)) {
            try {
                n.saveResult(r.id, u)
            } catch (e) {
                return void wx.showToast({
                    title: "未能保存，请再试一次",
                    icon: "none"
                })
            }
            this.setData(e({}, u, this.data[u] + 1)), this.showCard(o + 1)
        }
    },
    skip: function() {
        this.data.current && this.data.error && (this.setData({
            skipped: this.data.skipped + 1
        }), this.showCard(this.data.index + 1))
    },
    goBack: function() {
        wx.switchTab({
            url: "/pages/wordbook/index"
        })
    },
    onHide: function() {
        this.stopAudio()
    },
    onUnload: function() {
        this._gone = !0, this.stopAudio()
    }
});
