const tracker = require('../../utils/tracker');

Page({
  data: {
    sectionKey: '',
    grades: ['S1', 'S2', 'S3', 'S4'],
    gradeIndex: 0
  },

  onLoad(q) {
    this.setData({
      sectionKey: q.key
    });
  },

  submit(e) {
    const name = e.detail.value.name.trim();
    const grade = this.data.grades[this.data.gradeIndex];

    tracker.addSubject(this.data.sectionKey, name, grade)
      .then(() => {
        wx.showToast({ title: "Added" });
        wx.navigateBack();
      });
  }
});
