const storage = require('../../utils/storage');

Page({
  data: {
    showLogin: true,
    showPass: false,
    pass: '',
    invalid: false
  },

  onLoad() {
    const role = storage.getRole();
    if (role) {
      // already logged in
      wx.switchTab({ url: '/pages/about/about' });
    }
  },

  chooseGuest() {
    storage.setRole('guest');
    wx.switchTab({ url: '/pages/about/about' });
  },

  chooseModerator() {
    this.setData({ showLogin: false, showPass: true, pass: '', invalid: false });
  },

  onPassInput(e) {
    this.setData({ pass: e.detail.value });
  },

  cancelPass() {
    this.setData({ showPass: false, showLogin: true });
  },

  confirmPass() {
    if (this.data.pass === 'IAMMODERATOR') {
      storage.setRole('moderator');
      wx.switchTab({ url: '/pages/about/about' });
    } else {
      this.setData({ invalid: true });
    }
  }
});