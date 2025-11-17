const KEY = "contacts_v1";

export const loadLocal = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

export const saveLocal = (contacts) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(contacts));
  } catch {}
};
