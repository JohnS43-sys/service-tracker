function setRole(role) {
  wx.setStorageSync("role", role);
}

function getRole() {
  return wx.getStorageSync("role") || "guest";
}

function isModerator() {
  return getRole() === "moderator";
}

module.exports = { setRole, getRole, isModerator };
