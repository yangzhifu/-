"use strict";
var e = require("@babel/runtime/helpers/toConsumableArray.js"),
    t = require("6F59E974DCEBA85F093F81733C943750.js"),
    n = t.yinbiaolist,
    r = t.audioPath,
    i = require("5DA1B436DCEBA85F3BC7DC31BBD43750.js"),
    o = ["eɪ", "biː", "siː", "diː", "iː", "ef", "dʒiː", "eɪtʃ", "aɪ", "dʒeɪ", "keɪ", "el", "em", "en", "əʊ", "piː", "kjuː", "ɑː", "es", "tiː", "juː", "viː", "ˈdʌbljuː", "eks", "waɪ", "zed"],
    a = ["在 apple 中常发 /æ/，在 cake 中发 /eɪ/。先听字母名称，再听单词里的声音。", "常发 /b/：双唇闭合后放开，声带振动，不要在后面加一个“呃”。", "在 cat 中发 /k/；在 city 中发 /s/。同一个字母可以有不同读音。", "常发 /d/：舌尖抵住上齿龈后放开，声带振动。", "在 egg 中发 /e/；在 he 中发 /iː/；词尾 e 有时不发音。", "常发 /f/：上齿轻触下唇，气流从缝隙中通过，声带不振动。", "在 go 中发 /ɡ/，在 giant 中发 /dʒ/。留心不同单词的读音。", "常发 /h/：嘴巴自然张开，轻轻呼气，例如 hat。", "在 fish 中发 /ɪ/，在 kite 中发 /aɪ/。字母名也是 /aɪ/。", "常发 /dʒ/：舌前部先阻住气流再放开，声带振动，例如 jam。", "常发 /k/：舌后部抬起阻气，再放开；在 knee 中 k 不发音。", "常发 /l/：舌尖抵住上齿龈，气流从舌头两侧通过。", "常发 /m/：双唇闭合，声带振动，气流从鼻腔通过。", "常发 /n/：舌尖抵上齿龈，声带振动，气流从鼻腔通过。", "在 dog 中常发 /ɒ/（英式），在 nose 中发 /əʊ/。", "常发 /p/：双唇闭合后放开，气流冲出，声带不振动。", "常和 u 一起出现，qu 在 queen 中发 /kw/；不要把字母名称当作单词里的发音。", "在 red 中发 /r/：舌尖抬起但不碰上腭。词尾 r 是否发音与口音有关。", "在 sun 中发 /s/，在 nose 中发 /z/。听一听声带是否振动。", "常发 /t/：舌尖抵住上齿龈后放开，声带不振动。", "在 cup 中发 /ʌ/，在 use 中发 /juː/，在 put 中发 /ʊ/。", "常发 /v/：上齿轻触下唇，声带振动；和 /f/ 比较着读。", "常发 /w/：先拢圆双唇，再迅速滑向后面的元音，例如 wet。", "在 box 中常发 /ks/；在 exam 中发 /ɡz/。联想词也可以在词中或词尾找到 x。", "在 yes 中发 /j/；在 my 中发 /aɪ/；在 happy 末尾常发 /i/。", "常发 /z/：舌尖靠近上齿龈，气流摩擦，声带振动。字母名英式 /zed/，美式 /ziː/。"],
    u = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((function(e, t) {
        return {
            id: e,
            label: e + e.toLowerCase(),
            lower: e.toLowerCase(),
            nameIPA: "/".concat(o[t], "/"),
            tip: a[t],
            writingImage: i[e.toLowerCase()] || "",
            audio: "https://resource-cdn.tuxiaobei.com/pinyin_mina/yingyu/".concat(t + 1, "/letter.mp3"),
            tone: t % 6
        }
    })),
    c = {
        "ɑː": "嘴张大，舌身放低、略向后，声音拉长。",
        "ɔː": "双唇拢圆，舌后部抬起，保持长音。",
        "ɜː": "双唇放松，舌头居中，稳定地发长音。",
        "iː": "嘴角稍向两侧展开，舌前部抬高，声音拉长。",
        "uː": "双唇拢圆，舌后部抬高，声音拉长。",
        "ʌ": "嘴自然张开，舌身放低，短促发音。",
        "ɒ": "嘴张开、双唇稍圆，舌身靠后，短促发音。",
        "ə": "双唇和舌头放松，轻轻发短音，常出现在弱读音节。",
        "ɪ": "舌前部抬起但比 /iː/ 放松，短促发音。",
        "ʊ": "双唇稍圆，比 /uː/ 放松，短促发音。",
        e: "嘴半开，舌前部抬起，短促发音。",
        "æ": "嘴张得比 /e/ 大，舌头靠前，注意不要读成 /e/。",
        "aɪ": "从较开口的 /a/ 滑向 /ɪ/，口型逐渐收小。",
        "eɪ": "从 /e/ 滑向 /ɪ/，前重后轻，连成一个音。",
        "ɔɪ": "从圆唇的 /ɔ/ 滑向 /ɪ/，双唇逐渐展开。",
        "ɪə": "从 /ɪ/ 滑向放松的 /ə/，连贯发音。",
        "eə": "从 /e/ 滑向 /ə/，不要拆成两个音节。",
        "ʊə": "从 /ʊ/ 滑向 /ə/，双唇逐渐放松；不同口音可能有变化。",
        "əʊ": "从 /ə/ 滑向 /ʊ/，双唇逐渐拢圆。",
        "aʊ": "从开口的 /a/ 滑向 /ʊ/，双唇由开到圆。",
        p: "双唇闭合后突然放开，气流冲出，声带不振动。",
        b: "双唇闭合后放开，声带振动。",
        t: "舌尖抵住上齿龈后放开，声带不振动。",
        d: "舌尖抵住上齿龈后放开，声带振动。",
        k: "舌后部抵住软腭后放开，声带不振动。",
        g: "舌后部抵住软腭后放开，声带振动。",
        f: "上齿轻触下唇，让气流从缝隙通过，声带不振动。",
        v: "上齿轻触下唇，让气流摩擦通过，声带振动。",
        s: "舌尖靠近上齿龈，让气流摩擦通过，声带不振动。",
        z: "舌尖靠近上齿龈，让气流摩擦通过，声带振动。",
        "θ": "舌尖轻触上齿或稍伸到两齿之间，轻轻送气，声带不振动。",
        "ð": "舌尖轻触上齿或稍伸到两齿之间，让气流通过，声带振动。",
        "∫": "双唇稍向前，舌前部靠近上齿龈后方，送出摩擦气流，声带不振动。",
        "ʒ": "口型与 /ʃ/ 相近，让气流摩擦通过，同时声带振动。",
        tr: "由 /t/ 紧接 /r/，舌尖先接触齿龈再离开，连续发出辅音组合。",
        dr: "由 /d/ 紧接 /r/，注意连续过渡，是辅音组合。",
        ts: "由 /t/ 紧接 /s/，先阻气再摩擦，两个辅音连读。",
        dz: "由 /d/ 紧接 /z/，先阻气再摩擦，声带振动。",
        "t∫": "舌前部先阻住气流，再慢慢放开形成摩擦，声带不振动。",
        "dʒ": "舌前部先阻住气流，再放开形成摩擦，声带振动。",
        m: "双唇闭合，声带振动，让气流通过鼻腔。",
        n: "舌尖抵上齿龈，声带振动，气流从鼻腔通过。",
        "ŋ": "舌后部抬起接触软腭，气流从鼻腔通过，不要额外加 /ɡ/。",
        h: "嘴巴自然张开，让气流轻轻通过声门，像轻轻呼气。",
        r: "舌尖抬起但不碰上腭，双唇稍圆，声带振动。",
        l: "舌尖抵上齿龈，气流从舌头两侧通过。",
        j: "舌前部抬高，迅速滑向后面的元音，像 yes 开头的声音。",
        w: "双唇拢圆，舌后部抬高，再迅速滑向后面的元音。"
    },
    s = {
        dyy: "单元音",
        syy: "双元音",
        qzfy: "清浊辅音",
        qtfy: "其他辅音"
    };

function d(e) {
    for (var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random, n = e.slice(), r = n.length - 1; r > 0; r--) {
        var i = Math.floor(t() * (r + 1)),
            o = [n[i], n[r]];
        n[r] = o[0], n[i] = o[1]
    }
    return n
}

function l() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
    try {
        return decodeURIComponent(String(e))
    } catch (t) {
        return String(e)
    }
}
module.exports = {
    letters: u,
    getPool: function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "dyy";
        if ("ipa" !== e) return u;
        var i = Object.prototype.hasOwnProperty.call(s, t) ? t : "dyy";
        return n[i].map((function(e, t) {
            return {
                id: e.src,
                label: e.text,
                tip: c[e.text.replace(/\//g, "")],
                audio: r(e.src),
                tone: t % 6,
                group: i
            }
        }))
    },
    groupNames: s,
    createRounds: function(t) {
        var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random,
            r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
            i = d(t, n),
            o = i.findIndex((function(e) {
                return e.id === r
            }));
        return o >= 0 && i.unshift(i.splice(o, 1)[0]), i.slice(0, 10).map((function(r) {
            return {
                target: r,
                choices: d([r].concat(e(d(t.filter((function(e) {
                    return e.id !== r.id
                })), n).slice(0, 3))), n)
            }
        }))
    },
    decodeId: l,
    classroomUrl: function(e, t) {
        for (var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, r = "ipa" === t ? "pages-yinbiao" : "pages-learning", i = ["kind=".concat(t)], o = 0, a = ["group", "id", "focus"]; o < a.length; o++) {
            var u = a[o];
            n[u] && i.push(u + "=" + encodeURIComponent(l(n[u])))
        }
        return "/".concat(r, "/pages/").concat(e, "?").concat(i.join("&"))
    }
};
