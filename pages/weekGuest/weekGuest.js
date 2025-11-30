const { listGallery } = require('../../utils/gallery');

Page({
  data: { items: [] },

  onShow() {
    listGallery().then(items => {
      this.setData({ items });
    });
  }
});
