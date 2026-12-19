"use strict";
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
    t = require("../../../@babel/runtime/helpers/asyncToGenerator"),
    i = require("../../../@babel/runtime/helpers/objectSpread2"),
    a = require("../../../@babel/runtime/helpers/toConsumableArray");
require("../../../@babel/runtime/helpers/Arrayincludes");
var s = require("../../4BF30573DCEBA85F2D956D7464C53750.js"),
    o = require("../../A5D215B4DCEBA85FC3B47DB3E3D53750.js"),
    n = require("../../1AF2AEB1DCEBA85F7C94C6B6FED53750.js"),
    r = require("../../4D13E442DCEBA85F2B758C458AE53750.js"),
    d = {
        right: [0, 1, 2, 3].map((function(e) {
            return "/static/mp3/right".concat(e, ".mp3")
        })),
        wrong: [0, 1, 2, 3].map((function(e) {
            return "/static/mp3/wrong".concat(e, ".mp3")
        })),
        success: [0, 1].map((function(e) {
            return "/static/mp3/success".concat(e, ".mp3")
        }))
    };

function h(e) {
    for (var t = e.slice(), i = t.length - 1; i > 0; i--) {
        var a = Math.floor(Math.random() * (i + 1)),
            s = [t[a], t[i]];
        t[i] = s[0], t[a] = s[1]
    }
    return t
}
Page({
    data: {
        title: "",
        themeId: "",
        stage: "basic",
        stageLabel: "",
        mode: "",
        themeError: "",
        total: 0,
        currentIndex: 0,
        question: null,
        choices: [],
        answered: !1,
        selectedId: 0,
        progress: 0,
        passedCount: 0,
        completed: !1,
        feedback: "",
        audioError: "",
        playing: !1,
        roundKey: 0,
        readingTargets: [],
        imageFailed: !1,
        nav: {
            statusBarHeight: 24,
            navHeight: 44,
            navRight: 106
        }
    },
    onLoad: function() {
        var e = this,
            t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this._questionTicket = 0, this._promptTicket = 0, this.initNavigation();
        var i = o.getTheme(t.theme),
            a = "extension" === t.stage ? "extension" : "basic",
            s = t.mode;
        if (this.setData({
                themeId: i ? i.id : "",
                stage: a,
                mode: s
            }), i && ["listen", "read"].includes(s)) {
            if (this._pool = o.getWords(i.id, {
                    stage: a
                }).map((function(e, t) {
                    return n.decorate(e, t, i.id)
                })), this._pool.length) {
                var d = n.appearance(i.id);
                this.setData({
                    title: i.title,
                    total: this._pool.length,
                    stageLabel: "basic" === a ? d.basicLabel : d.extensionLabel
                }), this.audio = wx.createInnerAudioContext(), this.audio.onEnded((function() {
                    e.releaseRecording(), e._gone || e.setData({
                        playing: !1
                    })
                })), this.audio.onError((function() {
                    e._gone || e._hidden || (r.invalidateAudio(e.audio.src), e.stopAudio(), e.setData({
                        audioError: "读音暂时没播出来，点喇叭再试一次。"
                    }))
                })), this.effectAudio = wx.createInnerAudioContext();
                var h = this.replayGame();
                return this.startPreload(), h
            }
            this.setData({
                themeError: "这个分类还没有单词，请选择其他分类。"
            })
        } else this.setData({
            themeError: "练习暂不可用，请返回重新选择。"
        })
    },
    initNavigation: function() {
        this.setData({
            nav: s(wx)
        })
    },
    replayGame: function() {
        if (!this._gone && !this._hidden && this._pool) return this._questions = h(this._pool), this.setData({
            passedCount: 0,
            completed: !1,
            progress: 0
        }), this.startPreload(), this.startRound(0)
    },
    startRound: function(e) {
        if (!this._gone && !this._hidden && this._questions[e]) {
            this.clearTransition(), this.stopAudio(), this.stopFeedback(), this.cancelFollow();
            var t = this._questions[e],
                s = ++this._questionTicket,
                o = h(this._pool.filter((function(e) {
                    return e.phonicsWordId !== t.phonicsWordId && e.word !== t.word
                }))).slice(0, 3);
            return this.setData({
                currentIndex: e,
                question: t,
                roundKey: s,
                answered: !1,
                selectedId: 0,
                choices: h([t].concat(a(o))).map((function(e) {
                    return i(i({}, e), {}, {
                        imageFailed: !1
                    })
                })),
                readingTargets: [i(i({}, t), {}, {
                    roundKey: s
                })],
                feedback: "",
                audioError: "",
                imageFailed: !1,
                progress: Math.round(e / this.data.total * 100)
            }), "listen" === this.data.mode ? this.playPrompt() : void 0
        }
    },
    playPrompt: function() {
        var i = this;
        return t(e().mark((function t() {
            var a, s, o, n;
            return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                    case 0:
                        if (!(i._gone || i._hidden || i.data.answered || i.data.completed) && i.data.question && i.audio) {
                            e.next = 1;
                            break
                        }
                        return e.abrupt("return");
                    case 1:
                        if (i.stopAudio(), i.stopFeedback(), "read" === i.data.mode && i.cancelFollow(), a = i._promptTicket, s = i.data.question, i.setData({
                                audioError: ""
                            }), e.prev = 2, o = r.wordAudio(s, s.sound)) {
                            e.next = 4;
                            break
                        }
                        return e.next = 3, r.getDetail(s);
                    case 3:
                        n = e.sent, o = r.audioSource(((n.audio || []).find((function(e) {
                            return e.url
                        })) || {}).url || "");
                    case 4:
                        if (!(i._gone || i._hidden || a !== i._promptTicket || i.data.answered)) {
                            e.next = 5;
                            break
                        }
                        return e.abrupt("return");
                    case 5:
                        if (o) {
                            e.next = 6;
                            break
                        }
                        throw Error("Missing recording");
                    case 6:
                        i.audio.src = o, i._playingSource = o, r.retainAudio(o), i.setData({
                            playing: !0
                        }), i.audio.play(), e.next = 8;
                        break;
                    case 7:
                        e.prev = 7, e.catch(2), i._gone || i._hidden || a !== i._promptTicket || i.setData({
                            audioError: "读音暂时没加载出来，点喇叭重新试试。"
                        });
                    case 8:
                    case "end":
                        return e.stop()
                }
            }), t, null, [
                [2, 7]
            ])
        })))()
    },
    choosePicture: function(e) {
        if (!(this._gone || this._hidden || "listen" !== this.data.mode || this.data.answered || this.data.completed)) {
            var t = Number(e.currentTarget.dataset.wordId);
            if (this.data.choices.some((function(e) {
                    return e.phonicsWordId === t
                }))) {
                if (this.setData({
                        selectedId: t
                    }), t !== this.data.question.phonicsWordId) return this.setData({
                    feedback: "再听一遍，试试看。"
                }), this.stopAudio(), void this.playFeedback("wrong");
                this.passQuestion()
            }
        }
    },
    onFollowStart: function() {
        this.stopAudio(), this.stopFeedback(), this.setData({
            feedback: ""
        })
    },
    onFollowResult: function(e) {
        if (!(this._gone || this._hidden || "read" !== this.data.mode || this.data.answered || this.data.completed)) {
            var t = e.detail || {};
            if (Number(t.itemKey) === this.data.roundKey && "done" === t.status) {
                var i = t.result && t.result.overall;
                "number" != typeof i || !Number.isFinite(i) || i < 0 || i > 100 || (i >= 80 ? this.passQuestion() : (this.stopAudio(), this.playFeedback("wrong")))
            }
        }
    },
    passQuestion: function() {
        this.data.answered || (this.stopAudio(), this.setData({
            answered: !0,
            feedback: "答对啦！",
            passedCount: this.data.passedCount + 1,
            progress: Math.round((this.data.currentIndex + 1) / this.data.total * 100)
        }), this.playFeedback("right"), this.scheduleNext())
    },
    playFeedback: function(e) {
        var t = this;
        if (!this._gone && !this._hidden && this.effectAudio) {
            this.stopFeedback();
            var i = d[e];
            if (i) {
                this._feedbackKind = e, this._feedbackPending = !0, this.effectAudio.src = i[Math.floor(Math.random() * i.length)];
                var a = this._questionTicket,
                    s = this._feedbackGeneration;
                this._feedbackCallback = function() {
                    s === t._feedbackGeneration && a === t._questionTicket && t.finishFeedback()
                }, this.effectAudio.onEnded(this._feedbackCallback), this.effectAudio.onError(this._feedbackCallback), this._feedbackTimer = setTimeout(this._feedbackCallback, 4e3);
                try {
                    this.effectAudio.play()
                } catch (e) {
                    this.finishFeedback()
                }
            }
        }
    },
    finishFeedback: function() {
        if (this._feedbackPending && !this._gone && !this._hidden) {
            var e = this._feedbackKind;
            this.stopFeedback(), "wrong" !== e || "listen" !== this.data.mode || this.data.answered || this.data.completed ? "right" === e && this.advanceIfReady() : this.playPrompt()
        }
    },
    stopFeedback: function() {
        this._feedbackGeneration = (this._feedbackGeneration || 0) + 1, this._feedbackCallback && this.effectAudio && (this.effectAudio.offEnded && this.effectAudio.offEnded(this._feedbackCallback), this.effectAudio.offError && this.effectAudio.offError(this._feedbackCallback)), this._feedbackCallback = null, null != this._feedbackTimer && clearTimeout(this._feedbackTimer), this._feedbackTimer = null, this._feedbackPending = !1, this._feedbackKind = "", this.effectAudio && this.effectAudio.stop()
    },
    scheduleNext: function() {
        var e = this;
        this.clearTransition();
        var t = this._questionTicket;
        this._timer = setTimeout((function() {
            e._timer = null, e._gone || e._hidden || t !== e._questionTicket || !e.data.answered || (e._transitionReady = !0, e.advanceIfReady())
        }), 900)
    },
    advanceIfReady: function() {
        !this._transitionReady || this._feedbackPending || this._gone || this._hidden || !this.data.answered || this.data.completed || (this._transitionReady = !1, this.data.currentIndex + 1 < this.data.total ? this.startRound(this.data.currentIndex + 1) : (this.cancelFollow(), this.stopPreload(), this.setData({
            completed: !0,
            feedback: "",
            progress: 100
        }), this.playFeedback("success")))
    },
    clearTransition: function() {
        null != this._timer && clearTimeout(this._timer), this._timer = null, this._transitionReady = !1
    },
    cancelFollow: function() {
        var e = this.selectComponent && this.selectComponent("#game-follow-read");
        e && e.cancelRecording()
    },
    releaseRecording: function() {
        this._playingSource && r.releaseAudio(this._playingSource), this._playingSource = ""
    },
    stopAudio: function() {
        this._promptTicket++, this.audio && this.audio.stop(), this.releaseRecording(), this._gone || this.setData({
            playing: !1
        })
    },
    startPreload: function() {
        this._gone || this._hidden || this._preload || !this._pool || this.data.completed || (this._preload = r.preload(this._pool))
    },
    stopPreload: function() {
        this._preload && this._preload.cancel(), this._preload = null
    },
    imageError: function(e) {
        var t = Number(e.currentTarget.dataset.wordId);
        !this._gone && this.data.question && this.setData({
            imageFailed: t === this.data.question.phonicsWordId || this.data.imageFailed,
            choices: this.data.choices.map((function(e) {
                return e.phonicsWordId === t ? i(i({}, e), {}, {
                    imageFailed: !0
                }) : e
            }))
        })
    },
    retryImage: function(e) {
        var t = Number(e.currentTarget.dataset.wordId);
        this.setData({
            imageFailed: t !== this.data.question.phonicsWordId && this.data.imageFailed,
            choices: this.data.choices.map((function(e) {
                return e.phonicsWordId === t ? i(i({}, e), {}, {
                    imageFailed: !1
                }) : e
            }))
        })
    },
    backToMenu: function() {
        var e = this;
        this.clearTransition(), this.stopAudio(), this.stopFeedback(), this.cancelFollow(), this.stopPreload(), wx.navigateBack({
            fail: function() {
                return wx.redirectTo({
                    url: e.data.themeId ? "/word_card/pages/theme-practice/index?theme=".concat(encodeURIComponent(e.data.themeId), "&stage=").concat(e.data.stage) : "/word_card/pages/home/index"
                })
            }
        })
    },
    onShow: function() {
        this._hidden = !1, this.startPreload(), this.data.answered && !this.data.completed ? this.scheduleNext() : "listen" !== this.data.mode || this.data.playing || !this.data.question || this.data.completed || this.playPrompt()
    },
    onHide: function() {
        this._hidden = !0, this.clearTransition(), this.stopAudio(), this.stopFeedback(), this.cancelFollow(), this.stopPreload()
    },
    onUnload: function() {
        this._gone = !0, this._questionTicket++, this.onHide(), this.audio && this.audio.destroy(), this.effectAudio && this.effectAudio.destroy()
    },
    onResize: function() {
        this.initNavigation()
    }
});
