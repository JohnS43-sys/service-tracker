const { uploadImage, listGallery, deleteGallery } = require('../../utils/gallery');

Page({
  data: { items: [] },

  onShow() {
    this.refresh();
  },

  refresh() {
    listGallery().then(items => this.setData({ items }));
  },

  add() {
    wx.chooseImage({
      count: 1,
      success: res => {
        const temp = res.tempFilePaths[0];

        wx.showModal({
          title: "Caption",
          editable: true,
          success: r => {
            if (r.confirm) {
              uploadImage(temp, r.content).then(() => {
                wx.showToast({ title: "Added" });
                this.refresh();
              });
            }
          }
        });
      }
    });
  },

  remove(e) {
    deleteGallery(e.currentTarget.dataset.id).then(() => {
      wx.showToast({ title: "Deleted" });
      this.refresh();
    });
  }
});
