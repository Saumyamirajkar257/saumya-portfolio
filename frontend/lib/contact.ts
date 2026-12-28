export const limits = { name: 80, email: 254, message: 2000 };
export type Inquiry = Record<keyof typeof limits, string>;
export type Issues = Partial<Inquiry>;
export function validate(raw: unknown) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const input = raw as Record<string, unknown>;
  const keys = Object.keys(limits) as (keyof Inquiry)[];
  if (Object.keys(input).length !== keys.length || !keys.every((k) => typeof input[k] === "string"))
    return null;
  const value = {} as Inquiry;
  const issues: Issues = {};
  for (const k of keys) {
    const s = (input[k] as string).normalize("NFC").replace(/\r\n?/g, "\n").trim();
    value[k] = s;
    if (!s) issues[k] = "Enter your " + k + ".";
    else if (s.length > limits[k]) issues[k] = "Use up to " + limits[k] + " characters.";
    else if (/[\p{Cc}\p{Cf}]/u.test(k === "message" ? s.replace(/[\n\t]/g, "") : s))
      issues[k] = "Remove control characters.";
  }
  if (value.email && !/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(value.email))
    issues.email = "Enter an address like name@example.org.";
  if (value.message && value.message.length < 10) issues.message = "Use at least 10 characters.";
  return { value, issues };
}
