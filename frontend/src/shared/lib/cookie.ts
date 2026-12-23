export const readCookie = (name: string): string | null => {
    if (typeof document === "undefined") return null;
    const found = document.cookie.split("; ").find((row) => row.startsWith(`${name}=`));
    return found ? decodeURIComponent(found.slice(name.length + 1)) : null;
};

export const writeCookie = (name: string, value: string | null) => {
    if (typeof document === "undefined") return;
    const maxAge = value === null ? 0 : 60 * 60 * 24 * 365;
    document.cookie = `${name}=${encodeURIComponent(value ?? "")}; path=/; max-age=${maxAge}; SameSite=Lax`;
};

// переносит старое значение из localStorage, чтобы никого не разлогинило
export const readMigratedCookie = (name: string): string | null => {
    const current = readCookie(name);
    if (current !== null || typeof localStorage === "undefined") return current;
    const old = localStorage.getItem(name);
    if (old === null) return null;
    writeCookie(name, old);
    localStorage.removeItem(name);
    return old;
};