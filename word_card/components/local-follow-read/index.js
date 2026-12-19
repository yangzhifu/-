let recorder;
let recordingOwner;

function getRecorder() {
    if (!recorder) {
        recorder = wx.getRecorderManager();
        recorder.onStart(() => {
            if (!recordingOwner) return;
            if (!recordingOwner.data.visible || recordingOwner.data.status === "stopping") {
                recorder.stop();
                return;
            }
            recordingOwner.setData({ status: "recording" });
        });
        recorder.onStop(({ tempFilePath }) => {
            const owner = recordingOwner;
            recordingOwner = null;
            if (!owner || !owner.data.visible) return;
            owner.setData({
                status: "idle",
                recordingPath: tempFilePath || owner.data.recordingPath,
                message: tempFilePath ? "可以回放刚才的录音" : "没有录到声音，请再试一次"
            });
        });
        recorder.onError(({ errMsg }) => {
            const owner = recordingOwner;
            recordingOwner = null;
            if (!owner || !owner.data.visible) return;
            owner.setData({
                status: "idle",
                message: /auth|permission/i.test(errMsg) ? "请在小程序设置中允许使用麦克风" : "录音失败，请检查麦克风后再试"
            });
        });
    }
    return recorder;
}

Component({
    properties: { word: String },
    data: { visible: false, status: "idle", recordingPath: "", message: "" },
    lifetimes: { detached() { this.closePanel(); } },
    pageLifetimes: { hide() { this.closePanel(); } },
    methods: {
        openPanel() {
            this.triggerEvent("panelopen");
            this.setData({ visible: true, message: "" });
        },
        closePanel() {
            if (recordingOwner === this) this.stopRecording();
            if (this.player) {
                this.player.destroy();
                this.player = null;
            }
            if (this.data.visible) this.setData({ visible: false, status: "idle", recordingPath: "" });
        },
        toggleRecording() {
            if (recordingOwner === this) {
                this.stopRecording();
                return;
            }
            if (!this.data.visible || recordingOwner) return;
            if (this.player) this.player.stop();
            try {
                const manager = getRecorder();
                recordingOwner = this;
                this.setData({ status: "starting", message: "" });
                manager.start({ duration: 15000, format: "mp3" });
            } catch (error) {
                recordingOwner = null;
                this.setData({ status: "idle", message: "无法启动录音，请检查麦克风后再试" });
            }
        },
        stopRecording() {
            const status = this.data.status;
            if (status === "stopping") return;
            this.setData({ status: "stopping" });
            if (status === "recording") recorder.stop();
        },
        replay() {
            if (this.data.status !== "idle" || !this.data.recordingPath) return;
            if (!this.player) {
                this.player = wx.createInnerAudioContext();
                this.player.onError(() => this.setData({ message: "回放失败，请重新录音" }));
            }
            this.player.stop();
            this.player.src = this.data.recordingPath;
            this.player.play();
        },
        noop() {}
    }
});
