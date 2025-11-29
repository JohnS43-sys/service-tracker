const storage = require('../../utils/storage');

Page({
  data: {
    items: []
  },

  onShow() {
    const role = storage.getRole();

    // 🚨 If user is a moderator, redirect to moderator page
    if (role === 'moderator') {
      wx.redirectTo({ url: '/pages/weekModerator/weekModerator' });
      return;
    }

    this.refresh();
  },

  refresh() {
    const items = storage.getGallery();
    this.setData({ items });
  },

  goAbout() {
    wx.switchTab({ url: '/pages/about/about' });
  }
});
