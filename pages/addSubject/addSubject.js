const storage = require('../../utils/storage');

Page({
  data: {
    sectionKey: '',
    sectionName: '',
    grades: ['S1', 'S2', 'S3', 'S4'],
    gradeIndex: 0
  },

  onLoad(q) {
    this.setData({
      sectionKey: q.key || '',
      sectionName: decodeURIComponent(q.section || '')
    });
  },

  onPick(e) {
    this.setData({ gradeIndex: Number(e.detail.value) || 0 });
  },

  submit(e) {
    const name = (e.detail.value.name || '').trim();
    const grade = this.data.grades[this.data.gradeIndex];

    if (!name) {
      wx.showToast({ icon: 'none', title: 'Enter name' });
      return;
    }

    const tracker = storage.getTracker();
    const sections = (tracker.sections || []).map(sec => {
      if (sec.key !== this.data.sectionKey) return sec;

      const exists = (sec.subjects || []).some(s => s.name === name);
      if (exists) {
        wx.showModal({
          title: 'Invalid',
          content: 'Duplicate name found in this section.',
          showCancel: false,
          success: () => {
            wx.reLaunch({ url: '/pages/about/about' });
          }
        });
        return sec;
      }

      const subjects = [
        ...(sec.subjects || []),
        { name, grade, strikes: 0, hours: 0 }
      ];
      return { ...sec, subjects };
    });

    storage.setTracker({ sections });
    wx.showToast({ title: 'Added' });
    wx.navigateBack();
  }
});
