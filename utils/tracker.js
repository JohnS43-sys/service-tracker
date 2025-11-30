const { db } = require('./supabase');

// ========== SECTIONS ==========
function getSections() {
  return db("sections?select=*");
}

// ========== SUBJECTS ==========
function getSubjects(sectionKey) {
  return db(`subjects?section_key=eq.${sectionKey}&select=*`);
}

function addSubject(section_key, name, grade) {
  return db("subjects", "POST", {
    section_key, name, grade
  });
}

// ========== HOURS ==========
function addHours(subject_id, hours) {
  const now = new Date();
  return db("hours_log", "POST", {
    subject_id,
    hours,
    month: now.getMonth() + 1,
    year: now.getFullYear()
  });
}

// ========== MONTHLY REPORT ==========
function getMonthlyHours(subject_id, month, year) {
  return db(
    `hours_log?subject_id=eq.${subject_id}&month=eq.${month}&year=eq.${year}&select=hours`
  );
}

module.exports = {
  getSections, getSubjects, addSubject,
  addHours, getMonthlyHours
};
