const recommendations = require('../recommended-apps.js');
const currentAppId = 'wxfee8df1b1bdd9cbc';
const pinyinAppId = 'wxaadb7eeaa242c52a';
const endpoint = 'https://zufengrj.cn/assets/remote/pic.nbuu.net/config/link/pinyin.json';

function visibleApps(rows) {
  const seen = new Set([currentAppId]);
  return rows.filter(item => {
    if (!item || !item.appId || seen.has(item.appId)) return false;
    seen.add(item.appId);
    return true;
  });
}

Page({
  data: { resources: [] },

  onShow() {
    if (!this.data.resources.length) this.setData({ resources: visibleApps(recommendations) });
    if (this.loadingRecommendations) return;
    this.loadingRecommendations = true;
    wx.request({
      url: endpoint,
      timeout: 5000,
      success: ({ statusCode, data }) => {
        if (statusCode !== 200 || !data || data.code !== 200 || !Array.isArray(data.data)) return;
        const rows = data.data;
        const pinyin = recommendations.find(item => item.appId === pinyinAppId);
        const resources = pinyin && !rows.some(item => item && item.appId === pinyinAppId)
          ? [pinyin, ...rows] : rows;
        this.setData({ resources: visibleApps(resources) });
      },
      complete: () => { this.loadingRecommendations = false; }
    });
  },

  navigate(event) {
    const item = event.currentTarget.dataset.item;
    if (!item || !item.appId || item.appId === currentAppId) return;
    const options = { appId: item.appId };
    if (item.path) options.path = item.path;
    wx.navigateToMiniProgram(options);
  }
});
