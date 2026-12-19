const origin = 'https://zufengrj.cn';
Page({
  data: { failed: false },
  onShow() { this.reload(); },
  reload() {
    const url = origin + '/api/contact-qr/';
    const version = '?v=' + Date.now();
    this.setData({ official: url + 'official' + version, group: url + 'group' + version, failed: false });
  },
  onImageError() { this.setData({ failed: true }); },
  onShareAppMessage() { return { title: '关注公众号与加群', path: '/pages/gzh/index' }; }
});
