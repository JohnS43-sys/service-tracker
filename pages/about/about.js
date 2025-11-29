const storage = require('../../utils/storage');

Page({
  data: { role: '' },

  onShow() {
    this.setData({ role: storage.getRole() });
  },

  goTracker() {
    wx.navigateTo({ url: '/pages/entry/route?target=tracker' });
  },

  goWeek() {
    wx.navigateTo({ url: '/pages/entry/route?target=week' });
  },

  goAbout() {
    wx.navigateTo({ url: '/pages/about/about' });
  },


  logout() {
    wx.showModal({
      title: 'Logout',
      content: 'Are you sure you want to log out?',
      confirmText: 'Log Out',
      confirmColor: '#b91c1c',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync();
          wx.reLaunch({ url: '/pages/entry/route' });
        }
      }
    });
  }
});