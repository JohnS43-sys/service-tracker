const storage = require('../../utils/storage');

Page({
  data: {
    role: '',
    sections: [],
    hourInputs: {},
    showLogin: false,
    showPass: false,
    pass: '',
    invalid: false
  },

  onShow() {
    const role = storage.getRole();
    if (!role) {
      // Show popup if not logged in
      this.setData({ showLogin: true, showPass: false, invalid: false });
      return;
    }

    const tracker = storage.getTracker();
    const sections = (tracker.sections || []).map(s => ({
      ...s,
      open: !!s.open
    }));
    this.setData({ role, sections });
  },

  /* ===== LOGIN POPUP ===== */
  chooseGuest() {
    storage.setRole('guest');
    this.setData({ showLogin: false });
    this.onShow();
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
      this.setData({ showPass: false });
      this.onShow();
    } else {
      this.setData({ invalid: true });
    }
  },

  /* ===== EXISTING FUNCTIONS ===== */
  goAbout() {
    wx.switchTab({ url: '/pages/about/about' });
  },

  goWeek() {
    wx.switchTab({ url: '/pages/weekGuest/weekGuest' });
  },

  toggle(e) {
    const key = e.currentTarget.dataset.key;
    const sections = this.data.sections.map(s =>
      s.key === key ? { ...s, open: !s.open } : s
    );
    this.setData({ sections });
    storage.setTracker({
      sections: sections.map(({ open, ...rest }) => ({ ...rest, open }))
    });
  },

  onHourInput(e) {
    const key = e.currentTarget.dataset.key;
    const name = e.currentTarget.dataset.name;
    const value = e.detail.value;
    const hourInputs = { ...this.data.hourInputs };
    hourInputs[`${key}:${name}`] = value;
    this.setData({ hourInputs });
  },

  applyHours(e) {
    if (this.data.role !== 'moderator') return;

    const key = e.currentTarget.dataset.key;
    const name = e.currentTarget.dataset.name;
    const k = `${key}:${name}`;
    const delta = Number(this.data.hourInputs[k] || 0);

    if (!delta) {
      wx.showToast({ icon: 'none', title: 'Enter hours' });
      return;
    }

    const sections = this.data.sections.map(sec => {
      if (sec.key !== key) return sec;
      const subjects = sec.subjects.map(s =>
        s.name === name ? { ...s, hours: (Number(s.hours) || 0) + delta } : s
      );
      return { ...sec, subjects };
    });

    this.setData({
      sections,
      hourInputs: { ...this.data.hourInputs, [k]: '' }
    });

    storage.setTracker({
      sections: sections.map(({ open, ...rest }) => ({ ...rest, open }))
    });

    wx.showToast({ title: 'Hours added' });
  },

  addSubject(e) {
    const key = e.currentTarget.dataset.key;
    const name = e.currentTarget.dataset.name;
    wx.navigateTo({
      url: `/pages/addSubject/addSubject?key=${key}&section=${encodeURIComponent(name)}`
    });
  },

  tier(hours, bench) {
    if (!bench) return '';
    const h = Number(hours) || 0;
    if (h >= 200) return 'Platinum';
    if (h >= 150) return 'Gold';
    if (h >= 100) return 'Silver';
    if (h >= 50) return 'Bronze';
    return 'N/A';
  }
});
