const SUPABASE_URL = "https://yylotleigtslknxcscdb.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5bG90bGVpZ3RzbGtueGNzY2RiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0Njc1MjcsImV4cCI6MjA4MDA0MzUyN30.4EbP0AlEcstOFcU_eLn31yolRw9GFm9e2Kat7_8cflE";

function db(path, method = "GET", data = null) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${SUPABASE_URL}/rest/v1/${path}`,
      method,
      data,
      header: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
      },
      success: res => resolve(res.data),
      fail: reject
    });
  });
}

module.exports = { SUPABASE_URL, SUPABASE_KEY, db };
