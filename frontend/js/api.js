/* =====================================================================
   api.js — STANDALONE DEMO MODE
   -----------------------------------------------------------------------
   This file replaces real fetch() calls to a Spring Boot backend with a
   fully working mock backend that runs entirely in the browser, using
   localStorage as its "database". It re-implements the same business
   logic as the real backend (eligibility matching, study plan
   generation, weak-area classification, application stages, etc.) so
   every page works end-to-end with no server required.

   Every HTML page only ever calls api.get / api.post / api.put / api.del
   — exactly the same contract as the real version of this file — so no
   other file in the project needs to change to switch between demo mode
   and the real backend.
   ===================================================================== */

const DB_KEY = "egec_demo_db_v1";
const LATENCY = 220; // ms, purely cosmetic so it feels like a real request

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

function nextId(db, table) {
  db._seq = db._seq || {};
  db._seq[table] = (db._seq[table] || 0) + 1;
  return db._seq[table];
}

function stripPassword(user) {
  if (!user) return user;
  const { password, ...rest } = user;
  return rest;
}

/* --------------------------- Seed data --------------------------- */
function seedDB() {
  const db = {
    users: [], exams: [], eligibility: [], studyPlans: [],
    progress: [], weak: [], appTracker: [], notifications: [], admin: [],
    _seq: {}
  };

  db.admin.push({ id: nextId(db, "admin"), username: "admin", password: "admin123", email: "admin@examcompanion.com" });

  const students = [
    { name: "Arun Kumar", email: "arun.kumar@example.com", password: "password123", age: 24, qualification: "Bachelor", department: "Computer Science", skills: "Java,SQL,Problem Solving", interestedExamCategory: "SSC" },
    { name: "Priya Sharma", email: "priya.sharma@example.com", password: "password123", age: 22, qualification: "12th", department: "Any", skills: "Typing,General Awareness", interestedExamCategory: "Railway" },
    { name: "Karthik Raja", email: "karthik.raja@example.com", password: "password123", age: 27, qualification: "Master", department: "Electronics", skills: "Circuit Design,Aptitude", interestedExamCategory: "Technical" },
    { name: "Divya Menon", email: "divya.menon@example.com", password: "password123", age: 21, qualification: "Bachelor", department: "Mechanical", skills: "AutoCAD,Aptitude", interestedExamCategory: "Defence" }
  ];
  students.forEach(s => db.users.push({ id: nextId(db, "users"), role: "STUDENT", createdAt: new Date().toISOString(), ...s }));

  const exams = [
    { examName: "SSC CGL 2026", organization: "Staff Selection Commission", category: "SSC", eligibilityQualification: "Bachelor", eligibleDepartments: "Any", requiredSkills: "Reasoning,Quantitative Aptitude", minAge: 18, maxAge: 32, applicationStartDate: "2026-07-01", applicationEndDate: "2026-08-15", examDate: "2026-11-10", resultDate: "2027-01-20", syllabus: "Quantitative Aptitude, English Comprehension, General Intelligence & Reasoning, General Awareness", selectionProcess: "Tier 1 (Online) -> Tier 2 (Online) -> Document Verification" },
    { examName: "ISRO Scientist/Engineer", organization: "Indian Space Research Organisation", category: "Technical", eligibilityQualification: "Bachelor", eligibleDepartments: "Computer Science,Electronics,Mechanical,Any", requiredSkills: "Programming,Circuit Design,Problem Solving", minAge: 18, maxAge: 35, applicationStartDate: "2026-06-15", applicationEndDate: "2026-07-20", examDate: "2026-10-05", resultDate: "2026-12-01", syllabus: "Engineering core subjects, General Aptitude, Technical Reasoning", selectionProcess: "Written Test -> Interview" },
    { examName: "Railway JE (Junior Engineer)", organization: "Railway Recruitment Board", category: "Railway", eligibilityQualification: "Diploma", eligibleDepartments: "Mechanical,Electrical,Civil,Electronics", requiredSkills: "Technical Drawing,Aptitude", minAge: 18, maxAge: 30, applicationStartDate: "2026-05-01", applicationEndDate: "2026-06-10", examDate: "2026-09-15", resultDate: "2026-11-30", syllabus: "General Awareness, Physics & Chemistry, Basics of Computers, Technical Subject", selectionProcess: "CBT 1 -> CBT 2 -> Document Verification -> Medical Exam" },
    { examName: "IBPS PO", organization: "Institute of Banking Personnel Selection", category: "Banking", eligibilityQualification: "Bachelor", eligibleDepartments: "Any", requiredSkills: "Reasoning,Quantitative Aptitude,Computer Knowledge", minAge: 20, maxAge: 30, applicationStartDate: "2026-08-01", applicationEndDate: "2026-08-25", examDate: "2026-10-12", resultDate: "2027-01-05", syllabus: "Quantitative Aptitude, Reasoning, English Language, General/Financial Awareness, Computer Knowledge", selectionProcess: "Prelims -> Mains -> Interview" },
    { examName: "CDS (Combined Defence Services)", organization: "Union Public Service Commission", category: "Defence", eligibilityQualification: "Bachelor", eligibleDepartments: "Any", requiredSkills: "Physical Fitness,Aptitude", minAge: 19, maxAge: 24, applicationStartDate: "2026-07-10", applicationEndDate: "2026-08-05", examDate: "2026-11-01", resultDate: "2027-02-15", syllabus: "English, General Knowledge, Elementary Mathematics", selectionProcess: "Written Exam -> SSB Interview -> Medical Test" },
    { examName: "UPSC Civil Services Examination", organization: "Union Public Service Commission", category: "State PSC", eligibilityQualification: "Bachelor", eligibleDepartments: "Any", requiredSkills: "Analytical Thinking,General Studies", minAge: 21, maxAge: 32, applicationStartDate: "2026-02-01", applicationEndDate: "2026-03-15", examDate: "2026-06-01", resultDate: "2027-05-01", syllabus: "General Studies I & II, Optional Subject, Essay, Ethics", selectionProcess: "Prelims -> Mains -> Interview" },
    { examName: "State Police Constable Recruitment", organization: "State Police Department", category: "State PSC", eligibilityQualification: "12th", eligibleDepartments: "Any", requiredSkills: "Physical Fitness", minAge: 18, maxAge: 25, applicationStartDate: "2026-06-01", applicationEndDate: "2026-06-30", examDate: "2026-09-01", resultDate: "2026-11-15", syllabus: "General Knowledge, Reasoning, Numerical Ability, Physical Efficiency Test", selectionProcess: "Written Test -> Physical Efficiency Test -> Medical Test" }
  ];
  exams.forEach(e => db.exams.push({ id: nextId(db, "exams"), createdAt: new Date().toISOString(), ...e }));

  db.notifications.push(
    { id: nextId(db, "notifications"), examId: 1, title: "SSC CGL 2026 Applications Open", message: "The application window for SSC CGL 2026 is now open. Apply before the last date.", type: "GENERAL", createdAt: new Date(Date.now() - 3600e3).toISOString() },
    { id: nextId(db, "notifications"), examId: 2, title: "ISRO Recruitment Deadline Approaching", message: "Only a few days left to submit your ISRO Scientist/Engineer application.", type: "DEADLINE_ALERT", createdAt: new Date(Date.now() - 7200e3).toISOString() },
    { id: nextId(db, "notifications"), examId: null, title: "Platform Update", message: "New Weak Area Analyzer module has been added to help you focus your revision.", type: "GENERAL", createdAt: new Date(Date.now() - 10800e3).toISOString() }
  );

  // Sample activity for the seeded demo student (Arun Kumar, id 1) so the
  // dashboard/progress/weak-analysis/application-tracker pages have data
  // to show immediately on first login.
  const arunId = db.users[0].id;
  db.weak.push(
    { id: nextId(db, "weak"), userId: arunId, subject: "Quantitative Aptitude", topic: "Time and Work", totalQuestions: 20, mistakes: 12, weakLevel: "HIGH", suggestion: "Critical weak area in Quantitative Aptitude - Time and Work. Revise fundamentals daily and solve at least 20 practice questions before moving on.", createdAt: new Date().toISOString() },
    { id: nextId(db, "weak"), userId: arunId, subject: "Reasoning", topic: "Blood Relations", totalQuestions: 15, mistakes: 4, weakLevel: "MEDIUM", suggestion: "Reasoning - Blood Relations needs consistent practice. Dedicate extra sessions this week and review mistakes carefully.", createdAt: new Date().toISOString() },
    { id: nextId(db, "weak"), userId: arunId, subject: "General Awareness", topic: "Static GK", totalQuestions: 25, mistakes: 3, weakLevel: "LOW", suggestion: "General Awareness - Static GK is in good shape. Do periodic revision to maintain accuracy.", createdAt: new Date().toISOString() }
  );
  db.progress.push(
    { id: nextId(db, "progress"), userId: arunId, studyPlanId: null, subject: "Quantitative Aptitude", topic: "Percentages", status: "COMPLETED", progressPercentage: 100, updatedAt: new Date().toISOString() },
    { id: nextId(db, "progress"), userId: arunId, studyPlanId: null, subject: "Reasoning", topic: "Coding-Decoding", status: "IN_PROGRESS", progressPercentage: 55, updatedAt: new Date().toISOString() },
    { id: nextId(db, "progress"), userId: arunId, studyPlanId: null, subject: "English Language", topic: "Reading Comprehension", status: "PENDING", progressPercentage: 10, updatedAt: new Date().toISOString() }
  );
  db.appTracker.push(
    { id: nextId(db, "appTracker"), userId: arunId, examId: 1, status: "FEE_PAID", notes: "Paid application fee via UPI", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  );

  saveDB(db);
  return db;
}

function loadDB() {
  const raw = localStorage.getItem(DB_KEY);
  if (raw) {
    try { return JSON.parse(raw); } catch { /* fall through to reseed */ }
  }
  return seedDB();
}
function saveDB(db) { localStorage.setItem(DB_KEY, JSON.stringify(db)); }

/* --------------------- Shared domain logic (ported from the Java backend) --------------------- */

const APPLICATION_STAGES = [
  "APPLICATION_STARTED", "APPLICATION_SUBMITTED", "FEE_PAID",
  "ADMIT_CARD_RELEASED", "EXAM_COMPLETED", "RESULT_PUBLISHED"
];

const CATEGORY_SUBJECTS = {
  "SSC": ["Quantitative Aptitude", "Reasoning", "English Language", "General Awareness"],
  "BANKING": ["Quantitative Aptitude", "Reasoning", "English Language", "General/Financial Awareness", "Computer Knowledge"],
  "RAILWAY": ["Mathematics", "General Intelligence & Reasoning", "General Science", "General Awareness"],
  "DEFENCE": ["General Knowledge", "English", "Mathematics", "Physical & Medical Standards"],
  "STATE PSC": ["General Studies", "Aptitude", "Optional Subject", "Current Affairs"],
  "TECHNICAL": ["Core Engineering Subject", "General Aptitude", "Technical Reasoning", "Current Affairs in Science & Tech"]
};

function splitCsv(csv) {
  return (csv || "").split(",").map(s => s.trim()).filter(Boolean);
}

function qualificationMatches(userQual, requiredQual) {
  if (!userQual) return false;
  const uq = userQual.trim().toLowerCase();
  const rq = (requiredQual || "").trim().toLowerCase();
  if (!rq) return true;
  if (rq.includes(uq) || uq.includes(rq)) return true;
  const hierarchy = ["10th", "12th", "diploma", "bachelor", "graduate", "master", "postgraduate", "phd"];
  const levelOf = q => { for (let i = 0; i < hierarchy.length; i++) if (q.includes(hierarchy[i])) return i; return -1; };
  const userLevel = levelOf(uq), reqLevel = levelOf(rq);
  if (userLevel >= 0 && reqLevel >= 0) return userLevel >= reqLevel;
  return false;
}

function skillsMatch(userSkills, requiredSkills) {
  if (!userSkills) return false;
  const us = splitCsv(userSkills).map(s => s.toLowerCase());
  const rs = splitCsv(requiredSkills).map(s => s.toLowerCase());
  return rs.some(s => us.includes(s));
}

function matchExam(user, exam) {
  const reasons = [];
  if (exam.minAge != null && user.age < exam.minAge) reasons.push(`Age below minimum required (${exam.minAge})`);
  if (exam.maxAge != null && user.age > exam.maxAge) reasons.push(`Age above maximum allowed (${exam.maxAge})`);

  if (exam.eligibilityQualification) {
    if (!qualificationMatches(user.qualification, exam.eligibilityQualification)) {
      reasons.push(`Qualification mismatch (requires: ${exam.eligibilityQualification})`);
    }
  }
  if (exam.eligibleDepartments) {
    const allowed = splitCsv(exam.eligibleDepartments);
    const anyAllowed = allowed.some(d => d.toLowerCase() === "any");
    if (!anyAllowed && user.department) {
      const deptMatch = allowed.some(d => d.toLowerCase() === user.department.trim().toLowerCase());
      if (!deptMatch) reasons.push(`Department mismatch (accepted: ${exam.eligibleDepartments})`);
    }
  }

  if (reasons.length === 0) {
    let reason = "Meets age, qualification and department criteria";
    if (exam.requiredSkills) {
      reason += skillsMatch(user.skills, exam.requiredSkills) ? "; matching skills found" : `; consider building: ${exam.requiredSkills}`;
    }
    return { status: "ELIGIBLE", reason };
  }
  return { status: "NOT_ELIGIBLE", reason: reasons.join("; ") };
}

function classifyWeakLevel(mistakes, total) {
  const ratio = total > 0 ? mistakes / total : (mistakes > 5 ? 1 : mistakes > 2 ? 0.35 : 0.1);
  if (ratio >= 0.5) return "HIGH";
  if (ratio >= 0.25) return "MEDIUM";
  return "LOW";
}
function weakSuggestion(subject, topic, level) {
  const area = topic ? `${subject} - ${topic}` : subject;
  if (level === "HIGH") return `Critical weak area in ${area}. Revise fundamentals daily and solve at least 20 practice questions before moving on.`;
  if (level === "MEDIUM") return `${area} needs consistent practice. Dedicate extra sessions this week and review mistakes carefully.`;
  return `${area} is in good shape. Do periodic revision to maintain accuracy.`;
}

function resolveSubjects(exam) {
  if (exam.category) {
    const key = Object.keys(CATEGORY_SUBJECTS).find(k => exam.category.toUpperCase().includes(k));
    if (key) return CATEGORY_SUBJECTS[key];
  }
  return ["General Knowledge", "Quantitative Aptitude", "Reasoning", "English/Language", "Subject Core Concepts"];
}

function buildStudyPlan(exam, months, dailyHours) {
  const subjects = resolveSubjects(exam);
  const totalHours = months * 30 * dailyHours;
  const monthlyPlan = [];
  for (let m = 1; m <= months; m++) {
    const isFinal = m === months && months > 1;
    const hoursPerSubject = Math.round((dailyHours * 30) / subjects.length);
    monthlyPlan.push({
      month: m,
      focus: isFinal ? "Full Revision + Mock Tests + Weak Area Fixing" : `Concept Building + Practice - ${subjects[(m - 1) % subjects.length]} (Primary focus)`,
      subjectTargets: subjects.map(subject => ({
        subject,
        goal: isFinal ? "Revise complete syllabus + solve 5 mock tests" : "Complete core topics and attempt topic-wise tests",
        hoursAllocated: hoursPerSubject
      })),
      completionGoalPercent: Math.round((m / months) * 100)
    });
  }
  return {
    examName: exam.examName,
    totalMonths: months,
    dailyHours,
    totalEstimatedHours: Math.round(totalHours),
    monthlyPlan
  };
}

/* --------------------------- Router --------------------------- */

function parseUrl(path) {
  const [pathname, query] = path.split("?");
  const params = {};
  if (query) query.split("&").forEach(kv => {
    const [k, v] = kv.split("=");
    params[decodeURIComponent(k)] = decodeURIComponent(v || "");
  });
  return { pathname, params };
}

function fail(message) { const e = new Error(message); throw e; }

function route(db, rawPath, method, body) {
  const { pathname, params } = parseUrl(rawPath);
  const seg = pathname.split("/").filter(Boolean); // e.g. ["users","register"]

  /* ---------- USERS ---------- */
  if (seg[0] === "users") {
    if (seg[1] === "register" && method === "POST") {
      if (db.users.some(u => u.email.toLowerCase() === body.email.toLowerCase())) {
        fail(`Email already registered: ${body.email}`);
      }
      if (!body.password || body.password.length < 6) fail("Password is required and must be at least 6 characters");
      const user = { id: nextId(db, "users"), role: "STUDENT", createdAt: new Date().toISOString(), ...body };
      db.users.push(user);
      autoEvaluateEligibility(db, user.id);
      return stripPassword(user);
    }
    if (seg[1] === "login" && method === "POST") {
      const user = db.users.find(u => u.email.toLowerCase() === body.email.toLowerCase());
      if (!user || user.password !== body.password) fail("Invalid email or password");
      autoEvaluateEligibility(db, user.id);
      return stripPassword(user);
    }
    if (seg.length === 1 && method === "GET") return db.users.map(stripPassword);
    if (seg.length === 2 && method === "GET") {
      const user = db.users.find(u => u.id == seg[1]);
      if (!user) fail(`User not found with id: ${seg[1]}`);
      return stripPassword(user);
    }
    if (seg.length === 2 && method === "PUT") {
      const user = db.users.find(u => u.id == seg[1]);
      if (!user) fail(`User not found with id: ${seg[1]}`);
      Object.assign(user, {
        name: body.name, age: body.age, qualification: body.qualification,
        department: body.department, skills: body.skills, interestedExamCategory: body.interestedExamCategory
      });
      if (body.password) user.password = body.password;
      autoEvaluateEligibility(db, user.id);
      return stripPassword(user);
    }
    if (seg.length === 2 && method === "DELETE") {
      const idx = db.users.findIndex(u => u.id == seg[1]);
      if (idx === -1) fail(`User not found with id: ${seg[1]}`);
      db.users.splice(idx, 1);
      return null;
    }
  }

  /* ---------- ELIGIBILITY ---------- */
  if (seg[0] === "eligibility") {
    if (seg[1] === "evaluate" && method === "POST") {
      return autoEvaluateEligibility(db, Number(seg[2]));
    }
    if (seg[1] === "user") {
      const userId = Number(seg[2]);
      const list = db.eligibility.filter(e => e.userId === userId).map(withExam(db));
      if (seg[3] === "eligible") return list.filter(e => e.status === "ELIGIBLE");
      if (seg[3] === "not-eligible") return list.filter(e => e.status === "NOT_ELIGIBLE");
      return list;
    }
  }

  /* ---------- EXAMS ---------- */
  if (seg[0] === "exams") {
    if (seg.length === 1 && method === "POST") {
      const exam = { id: nextId(db, "exams"), createdAt: new Date().toISOString(), ...body };
      db.exams.push(exam);
      return exam;
    }
    if (seg.length === 1 && method === "GET") {
      return [...db.exams].sort((a, b) => (a.applicationEndDate || "9999").localeCompare(b.applicationEndDate || "9999"));
    }
    if (seg[1] === "search") {
      const kw = (params.keyword || "").toLowerCase();
      return db.exams.filter(e => e.examName.toLowerCase().includes(kw));
    }
    if (seg[1] === "filter") {
      const cat = (params.category || "").toLowerCase();
      return db.exams.filter(e => (e.category || "").toLowerCase() === cat);
    }
    if (seg[1] === "upcoming-deadlines") {
      const today = new Date().toISOString().slice(0, 10);
      return db.exams.filter(e => e.applicationEndDate && e.applicationEndDate > today)
        .sort((a, b) => a.applicationEndDate.localeCompare(b.applicationEndDate));
    }
    if (seg[1] === "upcoming-exam-dates") {
      const today = new Date().toISOString().slice(0, 10);
      return db.exams.filter(e => e.examDate && e.examDate > today).sort((a, b) => a.examDate.localeCompare(b.examDate));
    }
    if (seg.length === 2 && method === "GET") {
      const exam = db.exams.find(e => e.id == seg[1]);
      if (!exam) fail(`Exam not found with id: ${seg[1]}`);
      return exam;
    }
    if (seg.length === 2 && method === "PUT") {
      const exam = db.exams.find(e => e.id == seg[1]);
      if (!exam) fail(`Exam not found with id: ${seg[1]}`);
      Object.assign(exam, body);
      return exam;
    }
    if (seg.length === 2 && method === "DELETE") {
      const idx = db.exams.findIndex(e => e.id == seg[1]);
      if (idx === -1) fail(`Exam not found with id: ${seg[1]}`);
      db.exams.splice(idx, 1);
      return null;
    }
  }

  /* ---------- NOTIFICATIONS ---------- */
  if (seg[0] === "notifications") {
    if (seg.length === 1 && method === "POST") {
      const notif = { id: nextId(db, "notifications"), examId: body.exam ? body.exam.id : null, title: body.title, message: body.message, type: body.type || "GENERAL", createdAt: new Date().toISOString() };
      db.notifications.push(notif);
      return notif;
    }
    if (seg.length === 1 && method === "GET") {
      return [...db.notifications].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    if (seg.length === 2 && method === "DELETE") {
      const idx = db.notifications.findIndex(n => n.id == seg[1]);
      if (idx === -1) fail(`Notification not found with id: ${seg[1]}`);
      db.notifications.splice(idx, 1);
      return null;
    }
    if (seg[1] === "reminders") return [];
    if (seg[1] === "calendar") return [...db.exams];
  }

  /* ---------- STUDY PLANS ---------- */
  if (seg[0] === "study-plans") {
    if (seg[1] === "generate" && method === "POST") {
      const user = db.users.find(u => u.id === body.userId);
      const exam = db.exams.find(e => e.id === body.examId);
      if (!user) fail(`User not found with id: ${body.userId}`);
      if (!exam) fail(`Exam not found with id: ${body.examId}`);
      const details = buildStudyPlan(exam, body.availableMonths, body.dailyHours);
      const plan = { id: nextId(db, "studyPlans"), userId: user.id, examId: exam.id, availableMonths: body.availableMonths, dailyHours: body.dailyHours, planDetails: JSON.stringify(details), createdAt: new Date().toISOString() };
      db.studyPlans.push(plan);
      return plan;
    }
    if (seg[1] === "user") return db.studyPlans.filter(p => p.userId == seg[2]);
    if (seg.length === 2 && method === "GET") {
      const plan = db.studyPlans.find(p => p.id == seg[1]);
      if (!plan) fail(`Study plan not found with id: ${seg[1]}`);
      return plan;
    }
    if (seg.length === 2 && method === "DELETE") {
      const idx = db.studyPlans.findIndex(p => p.id == seg[1]);
      if (idx === -1) fail(`Study plan not found with id: ${seg[1]}`);
      db.studyPlans.splice(idx, 1);
      return null;
    }
  }

  /* ---------- PROGRESS ---------- */
  if (seg[0] === "progress") {
    if (seg.length === 1 && method === "POST") {
      const record = { id: nextId(db, "progress"), userId: body.userId, studyPlanId: body.studyPlanId || null, subject: body.subject, topic: body.topic, status: body.status || "PENDING", progressPercentage: body.progressPercentage ?? 0, updatedAt: new Date().toISOString() };
      db.progress.push(record);
      return record;
    }
    if (seg[1] === "user" && seg[3] === "summary") {
      const records = db.progress.filter(r => r.userId == seg[2]);
      const overall = records.length ? records.reduce((s, r) => s + (r.progressPercentage || 0), 0) / records.length : 0;
      const completed = records.filter(r => r.status === "COMPLETED").length;
      const pending = records.filter(r => r.status !== "COMPLETED");
      return { overallProgressPercentage: Math.round(overall * 100) / 100, totalTopicsTracked: records.length, completedTopics: completed, pendingTopics: pending };
    }
    if (seg[1] === "user") return db.progress.filter(r => r.userId == seg[2]);
    if (seg.length === 2 && method === "PUT") {
      const record = db.progress.find(r => r.id == seg[1]);
      if (!record) fail(`Progress record not found with id: ${seg[1]}`);
      if (body.status != null) record.status = body.status;
      if (body.progressPercentage != null) record.progressPercentage = body.progressPercentage;
      record.updatedAt = new Date().toISOString();
      return record;
    }
    if (seg.length === 2 && method === "DELETE") {
      const idx = db.progress.findIndex(r => r.id == seg[1]);
      if (idx === -1) fail(`Progress record not found with id: ${seg[1]}`);
      db.progress.splice(idx, 1);
      return null;
    }
  }

  /* ---------- WEAK ANALYSIS ---------- */
  if (seg[0] === "weak-analysis") {
    if (seg.length === 1 && method === "POST") {
      const level = classifyWeakLevel(body.mistakes, body.totalQuestions || 0);
      const record = { id: nextId(db, "weak"), userId: body.userId, subject: body.subject, topic: body.topic, totalQuestions: body.totalQuestions, mistakes: body.mistakes, weakLevel: level, suggestion: weakSuggestion(body.subject, body.topic, level), createdAt: new Date().toISOString() };
      db.weak.push(record);
      return record;
    }
    if (seg[1] === "user" && seg[3] === "grouped") {
      const records = db.weak.filter(r => r.userId == seg[2]);
      const grouped = {};
      records.forEach(r => { (grouped[r.weakLevel] = grouped[r.weakLevel] || []).push(r); });
      return grouped;
    }
    if (seg[1] === "user") return [...db.weak.filter(r => r.userId == seg[2])].sort((a, b) => b.mistakes - a.mistakes);
    if (seg.length === 2 && method === "DELETE") {
      const idx = db.weak.findIndex(r => r.id == seg[1]);
      if (idx === -1) fail(`Weak analysis record not found with id: ${seg[1]}`);
      db.weak.splice(idx, 1);
      return null;
    }
  }

  /* ---------- APPLICATION TRACKER ---------- */
  if (seg[0] === "application-tracker") {
    if (seg[1] === "start" && method === "POST") {
      let tracker = db.appTracker.find(t => t.userId === body.userId && t.examId === body.examId);
      if (!tracker) {
        tracker = { id: nextId(db, "appTracker"), userId: body.userId, examId: body.examId, status: APPLICATION_STAGES[0], notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
        db.appTracker.push(tracker);
      }
      return tracker;
    }
    if (seg[1] === "stages") return APPLICATION_STAGES;
    if (seg[1] === "user") return db.appTracker.filter(t => t.userId == seg[2]).map(withExam(db, "examId"));
    if (seg[2] === "status" && method === "PUT") {
      const tracker = db.appTracker.find(t => t.id == seg[1]);
      if (!tracker) fail(`Application tracker record not found with id: ${seg[1]}`);
      if (!APPLICATION_STAGES.includes(body.status)) fail(`Invalid status. Must be one of: ${APPLICATION_STAGES.join(", ")}`);
      tracker.status = body.status;
      if (body.notes != null) tracker.notes = body.notes;
      tracker.updatedAt = new Date().toISOString();
      return tracker;
    }
    if (seg.length === 2 && method === "DELETE") {
      const idx = db.appTracker.findIndex(t => t.id == seg[1]);
      if (idx === -1) fail(`Application tracker record not found with id: ${seg[1]}`);
      db.appTracker.splice(idx, 1);
      return null;
    }
  }

  /* ---------- ADMIN ---------- */
  if (seg[0] === "admin") {
    if (seg[1] === "login" && method === "POST") {
      const admin = db.admin.find(a => a.username === body.email);
      if (!admin || admin.password !== body.password) fail("Invalid admin credentials");
      return stripPassword(admin);
    }
    if (seg[1] === "register" && method === "POST") {
      const admin = { id: nextId(db, "admin"), username: body.username, password: body.password, email: body.email };
      db.admin.push(admin);
      return stripPassword(admin);
    }
  }

  fail(`Unknown demo-mode route: ${method} ${pathname}`);
}

function withExam(db, examKey = "examId") {
  return (record) => ({ ...record, exam: db.exams.find(e => e.id === record[examKey]) || null });
}

function autoEvaluateEligibility(db, userId) {
  const user = db.users.find(u => u.id === userId);
  if (!user) fail(`User not found with id: ${userId}`);
  db.eligibility = db.eligibility.filter(e => e.userId !== userId);
  const results = db.exams.map(exam => {
    const { status, reason } = matchExam(user, exam);
    const record = { id: nextId(db, "eligibility"), userId, examId: exam.id, status, reason, checkedAt: new Date().toISOString() };
    db.eligibility.push(record);
    return record;
  });
  return results.map(withExam(db));
}

/* --------------------------- Public api object --------------------------- */

async function apiRequest(path, method, body) {
  await wait(LATENCY);
  const db = loadDB();
  const data = route(db, path, method, body ?? null);
  saveDB(db);
  return data;
}

const api = {
  get: (path) => apiRequest(path, "GET"),
  post: (path, body) => apiRequest(path, "POST", body),
  put: (path, body) => apiRequest(path, "PUT", body),
  del: (path) => apiRequest(path, "DELETE")
};

// Expose a manual reset for convenience during a demo walkthrough.
window.resetDemoData = function () {
  localStorage.removeItem(DB_KEY);
  location.reload();
};
