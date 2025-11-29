const KEYS = {
  ROLE: 'role',
  GALLERY: 'galleryItems',
  TRACKER: 'trackerData'
  };
  function getRole(){ return wx.getStorageSync(KEYS.ROLE) || ''; }
  function setRole(v){ wx.setStorageSync(KEYS.ROLE, v); }
  function getGallery(){ return wx.getStorageSync(KEYS.GALLERY) || []; }
  function setGallery(list){ wx.setStorageSync(KEYS.GALLERY, list); }
  function getTracker(){ return wx.getStorageSync(KEYS.TRACKER) || {sections:
  []}; }
  function setTracker(data){ wx.setStorageSync(KEYS.TRACKER, data); }
  module.exports = { KEYS, getRole, setRole, getGallery, setGallery, getTracker,
  setTracker };