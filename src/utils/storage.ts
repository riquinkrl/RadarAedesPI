export function load<T>(k: string, d: T): T {
  try {
    const raw = localStorage.getItem(k);
    return raw !== null ? (JSON.parse(raw) as T) : d;
  } catch {
    return d;
  }
}

export function save<T>(k: string, v: T): void {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    // ignora erro de cota/privacidade
  }
}
