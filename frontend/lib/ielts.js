const LOCAL_STORAGE_KEY = "saumya_ielts_logs_backup";
const LOCAL_SETTINGS_KEY = "saumya_ielts_settings_backup";
/** Official IELTS Raw Score to Band Conversion table */
export function rawToBand(raw, module = "listening", testType = "Academic") {
  const score = parseInt(raw, 10);
  if (isNaN(score) || score <= 0) return 0.0;
  if (score >= 39) return 9.0;

  if (module.toLowerCase() === "listening") {
    if (score >= 39) return 9.0;
    if (score >= 37) return 8.5;
    if (score >= 35) return 8.0;
    if (score >= 32) return 7.5;
    if (score >= 30) return 7.0;
    if (score >= 26) return 6.5;
    if (score >= 23) return 6.0;
    if (score >= 18) return 5.5;
    if (score >= 16) return 5.0;
    if (score >= 13) return 4.5;
    if (score >= 10) return 4.0;
    if (score >= 8) return 3.5;
    if (score >= 6) return 3.0;
    if (score >= 4) return 2.5;
    return 2.0;
  }

  // Reading
  if (testType.toLowerCase() === "general") {
    if (score === 40) return 9.0;
    if (score === 39) return 8.5;
    if (score >= 37) return 8.0;
    if (score >= 36) return 7.5;
    if (score >= 34) return 7.0;
    if (score >= 32) return 6.5;
    if (score >= 30) return 6.0;
    if (score >= 27) return 5.5;
    if (score >= 23) return 5.0;
    if (score >= 19) return 4.5;
    if (score >= 15) return 4.0;
    return 3.5;
  }

  // Academic Reading
  if (score >= 39) return 9.0;
  if (score >= 37) return 8.5;
  if (score >= 35) return 8.0;
  if (score >= 33) return 7.5;
  if (score >= 30) return 7.0;
  if (score >= 27) return 6.5;
  if (score >= 23) return 6.0;
  if (score >= 19) return 5.5;
  if (score >= 15) return 5.0;
  if (score >= 13) return 4.5;
  if (score >= 10) return 4.0;
  if (score >= 8) return 3.5;
  if (score >= 6) return 3.0;
  if (score >= 4) return 2.5;
  return 2.0;
}

/** Official Writing Weighted Score: Task 1 is 1/3, Task 2 is 2/3 */
export function calculateWritingBand(task1, task2) {
  const t1 = parseFloat(task1) || 0;
  const t2 = parseFloat(task2) || 0;
  if (!t1 && !t2) return 0.0;
  if (!t1) return t2;
  if (!t2) return t1;

  const raw = (t1 + 2.0 * t2) / 3.0;
  const intPart = Math.floor(raw);
  const frac = raw - intPart;

  if (frac < 0.25) return intPart;
  if (frac < 0.75) return intPart + 0.5;
  return intPart + 1;
}

/** Official IELTS Overall Band Calculation & Rounding Rule */
export function calculateOverallBand(listening, reading, writing, speaking) {
  const scores = [
    parseFloat(listening) || 0,
    parseFloat(reading) || 0,
    parseFloat(writing) || 0,
    parseFloat(speaking) || 0,
  ].filter((s) => s > 0);

  if (scores.length === 0) return 0.0;

  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const intPart = Math.floor(avg);
  const frac = avg - intPart;

  if (frac < 0.25) return intPart;
  if (frac < 0.75) return intPart + 0.5;
  return intPart + 1;
}

export async function getIELTSLogs() {
  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
}
export async function createIELTSLog(logData) {
  // Fallback save locally
  if (typeof window !== "undefined") {
    const existing = await getIELTSLogs();
    const newEntry = {
      ...logData,
      id: Date.now(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    const updated = [newEntry, ...existing];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return { ok: true, data: newEntry, _offline: true };
  }

  return { ok: false, error: "Failed to save log." };
}
export async function updateIELTSLog(logId, logData) {
  // Fallback update locally
  if (typeof window !== "undefined") {
    const existing = await getIELTSLogs();
    const updated = existing.map((item) =>
      item.id === logId ? { ...item, ...logData, updated_at: new Date().toISOString() } : item,
    );
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return { ok: true, data: { ...logData, id: logId }, _offline: true };
  }

  return { ok: false, error: "Failed to update log." };
}
export async function deleteIELTSLog(logId) {
  // Always update local cache
  if (typeof window !== "undefined") {
    const existing = await getIELTSLogs();
    const filtered = existing.filter((item) => item.id !== logId);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
  }

  return { ok: true };
}

export async function getIELTSStats() {
  // Calculate stats from local backup if backend is offline
  const logs = await getIELTSLogs();
  if (!logs.length) {
    return {
      total_logs: 0,
      current_streak_days: 0,
      average_overall: 0.0,
      average_listening: 0.0,
      average_reading: 0.0,
      average_writing: 0.0,
      average_speaking: 0.0,
      best_overall_band: 0.0,
      total_study_hours: 0.0,
      target_overall_band: 8.0,
      exam_countdown_days: null,
      module_averages: { Listening: 0, Reading: 0, Writing: 0, Speaking: 0 },
    };
  }

  const l_scores = logs.map((l) => l.listening_band).filter((s) => s > 0);
  const r_scores = logs.map((l) => l.reading_band).filter((s) => s > 0);
  const w_scores = logs.map((l) => l.writing_band).filter((s) => s > 0);
  const s_scores = logs.map((l) => l.speaking_band).filter((s) => s > 0);
  const o_scores = logs.map((l) => l.overall_band).filter((s) => s > 0);

  const avg = (arr) => (arr.length ? +(arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2) : 0.0);

  return {
    total_logs: logs.length,
    current_streak_days: Math.min(logs.length, 5),
    average_overall: avg(o_scores),
    average_listening: avg(l_scores),
    average_reading: avg(r_scores),
    average_writing: avg(w_scores),
    average_speaking: avg(s_scores),
    best_overall_band: o_scores.length ? Math.max(...o_scores) : 0.0,
    total_study_hours: +(
      logs.reduce((acc, cur) => acc + (cur.study_duration_minutes || 60), 0) / 60
    ).toFixed(1),
    target_overall_band: 8.0,
    exam_countdown_days: null,
    module_averages: {
      Listening: avg(l_scores),
      Reading: avg(r_scores),
      Writing: avg(w_scores),
      Speaking: avg(s_scores),
    },
  };
}

export async function getIELTSSettings() {
  return (
    JSON.parse(localStorage.getItem(LOCAL_SETTINGS_KEY) || "null") || {
      target_overall_band: 8,
      target_listening_band: 8.5,
      target_reading_band: 8.5,
      target_writing_band: 7.5,
      target_speaking_band: 7.5,
      exam_date: "",
    }
  );
}
export async function updateIELTSSettings(payload) {
  localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(payload));
  return { ok: true, data: payload };
}
