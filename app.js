// app.js
App({
  onLaunch() {
    console.log("Service Tracker (Supabase Edition) started.");

    // initialize role only if missing
    const role = wx.getStorageSync("role");
    if (!role) {
      wx.setStorageSync("role", "guest");
    }

    this.globalData = {};
  }
});
