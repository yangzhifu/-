"use strict";
var o = require("31E555E4DCEBA85F57833DE3E1943750.js").createAudioSession;
module.exports = {
    createPlayer: function(n, t) {
        var r, a = function() {
            var o = r;
            r = null, o && o.stop(), t(!1)
        };
        return {
            play: function(e) {
                if (a(), e) try {
                    var i = o(n);
                    r = i;
                    var u = function(o) {
                        i.markReady(), r === i && (a(), o && n.showToast({
                            title: "声音加载失败，请再试一次",
                            icon: "none"
                        }))
                    };
                    i.audio.onEnded((function() {
                        return u(!1)
                    })), i.audio.onError((function() {
                        return u(!0)
                    })), i.audio.onPlay((function() {
                        return i.markReady()
                    })), i.audio.obeyMuteSwitch = !1, t(!0), i.audio.src = e, i.audio.play()
                } catch (o) {
                    a(), n.showToast({
                        title: "暂时无法播放，请重试",
                        icon: "none"
                    })
                }
            },
            stop: a
        }
    }
};
