const key = "aac-saved-roles";
export function savedRoles(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value)
      ? value.filter((v) => typeof v === "string")
      : [];
  } catch {
    return [];
  }
}
export function toggleRole(id: string) {
  const saved = new Set(savedRoles());
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  localStorage.setItem(key, JSON.stringify([...saved]));
}
