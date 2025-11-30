const { SUPABASE_URL, SUPABASE_KEY, db } = require('./supabase');

function listGallery() {
  return db("gallery?select=*&order=created_at.desc");
}

function uploadImage(path, caption) {
  return new Promise((resolve, reject) => {
    const filename = `w_${Date.now()}.jpg`;

    wx.uploadFile({
      url: `${SUPABASE_URL}/storage/v1/object/gallery/${filename}`,
      filePath: path,
      name: "file",
      header: {
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "apikey": SUPABASE_KEY
      },
      success: (res) => {
        const image_url =
          `${SUPABASE_URL}/storage/v1/object/public/gallery/${filename}`;

        db("gallery", "POST", { image_url, caption })
          .then(resolve)
          .catch(reject);
      },
      fail: reject
    });
  });
}

function deleteGallery(id) {
  return db(`gallery?id=eq.${id}`, "DELETE");
}

module.exports = { listGallery, uploadImage, deleteGallery };
