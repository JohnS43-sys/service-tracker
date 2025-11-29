const storage = require('../../utils/storage');

function uid() {
  return 'g' + Math.random().toString(36).slice(2) + Date.now();
}

Page({
  data: { 
    items: [],
    sortDescending: true // true = newest first
  },

  onShow() {
    const role = storage.getRole();
    if (role !== 'moderator') {
      wx.redirectTo({ url: '/pages/weekGuest/weekGuest' });
      return;
    }
    this.refresh();
  },

  refresh() {
    let items = storage.getGallery();
    // sort newest first by default
    if (this.data.sortDescending) {
      items = items.sort((a, b) => b.id.localeCompare(a.id));
    } else {
      items = items.sort((a, b) => a.id.localeCompare(b.id));
    }
    this.setData({ items });
  },

  sortByRecent() {
    const sortDescending = !this.data.sortDescending;
    this.setData({ sortDescending });
    this.refresh();
    wx.showToast({
      title: sortDescending ? 'Sorted: Newest First' : 'Sorted: Oldest First',
      icon: 'none'
    });
  },

  add() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      success: (res) => {
        const path = res.tempFilePaths[0];
        wx.showModal({
          title: 'Add Caption',
          editable: true,
          placeholderText: 'Enter caption here...',
          success: (modalRes) => {
            if (modalRes.confirm) {
              const caption = modalRes.content || '';
              const items = storage.getGallery();
              const newItem = { id: uid(), url: path, caption };
              items.unshift(newItem);
              storage.setGallery(items);
              this.refresh();
              wx.showToast({ title: 'Added' });
            }
          }
        });
      }
    });
  },

  remove(e) {
    const id = e.currentTarget.dataset.id;
    const items = storage.getGallery().filter(x => x.id !== id);
    storage.setGallery(items);
    this.refresh();
  }
});
