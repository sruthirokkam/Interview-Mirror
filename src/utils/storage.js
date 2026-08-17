const STORAGE_KEY = "interview-mirror-sessions";

function readSessions() {
  try {
    const rawValue = localStorage.getItem(STORAGE_KEY);

    if (!rawValue) {
      return [];
    }

    const parsedValue = JSON.parse(rawValue);
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
}

export function saveSession(session) {
  const existingSessions = readSessions();
  const nextSessions = [session, ...existingSessions];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSessions));
  return session;
}

export function getSessions() {
  return readSessions().sort((first, second) => new Date(second.date) - new Date(first.date));
}

export function getSessionById(sessionId) {
  return readSessions().find((session) => session.id === sessionId) ?? null;
}

export function clearSessions() {
  localStorage.removeItem(STORAGE_KEY);
}

export { STORAGE_KEY };
