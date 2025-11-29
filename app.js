// app.js
App({
  onLaunch() {

  if (!wx.cloud) {
  console.warn('Basic local mode, no cloud required.');
  }
  const role = wx.getStorageSync('role') || '';
  if (!role) wx.setStorageSync('role', '');
  // Seed gallery storage if missing
  if (!wx.getStorageSync('galleryItems')) {
  wx.setStorageSync('galleryItems', []);
  }
  // Seed tracker data if missing
  if (!wx.getStorageSync('trackerData')) {
  wx.setStorageSync('trackerData', {
  sections: [
  { key: 'reading', name: 'Reading Buddies', subjects: [] },
  { key: 'tutoring', name: 'Main Campus Tutoring', subjects: [] },
  { key: 'newsletter', name: 'Newsletter Translation', subjects: [] },
  { key: 'others', name: 'Others', subjects: [] }
  ]
  });
  }
  this.globalData = {};
  }
  });
