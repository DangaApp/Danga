export function sanitizeName(name: string): string {
  name = name.toLowerCase();

  // Remove bad characters
  name = name.replace(/[#_\-.()]/g, "");

  // Replace $ with s
  name = name.replace(/\$/g, "s");
  return name;
}
