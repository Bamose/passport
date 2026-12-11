const STORAGE_KEY = 'passguard.access-key';
const listeners = new Set<() => void>();

export const BUILT_IN_KEY = import.meta.env.VITE_API_KEY ?? '';

function read() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function write(value: string) {
  try {
    if (value) {
      sessionStorage.setItem(STORAGE_KEY, value);
    } else {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    return;
  }
}

export const accessKey = {
  get: () => BUILT_IN_KEY || read(),
  set(value: string) {
    write(value);
    for (const listener of listeners) {
      listener();
    }
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
