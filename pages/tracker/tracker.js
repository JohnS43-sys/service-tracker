const auth = require('../../utils/auth');
const tracker = require('../../utils/tracker');

Page({
  data: {
    role: '',
    sections: [],
    subjectsBySection: {}
  },

  onShow() {
    const role = auth.getRole();
    this.setData({ role });

    tracker.getSections().then(sections => {
      this.setData({ sections });

      // load subjects for each section
      sections.forEach(sec => {
        tracker.getSubjects(sec.key).then(subs => {
          this.setData({
            subjectsBySection: {
              ...this.data.subjectsBySection,
              [sec.key]: subs
            }
          });
        });
      });
    });
  },

  addHours(e) {
    if (!auth.isModerator()) return;

    const id = e.currentTarget.dataset.id;
    const delta = Number(e.currentTarget.dataset.delta);

    tracker.addHours(id, delta).then(() => {
      wx.showToast({ title: "Hours added" });
      this.onShow();
    });
  }
});
