const MAX_AMOUNT = 9_999_999_999.99;
const UUID = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i;
const DATE = /^(\d{4}-\d{2}-\d{2})(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/;

//BACKEND - to validate API routes

export async function readJsonObject(request: Request): Promise<Record<string, unknown>> {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {};
  }
  return body as Record<string, unknown>;
}

export function isId(id: string) {
  return UUID.test(id);
}

export function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && !value.includes('\0');
}

export function isAmount(value: unknown, min = 0.01): value is number {
  return typeof value === 'number' && value >= min && value <= MAX_AMOUNT
    && Math.round(value * 100) / 100 === value;
}

export function isDate(value: unknown): value is string {
  const match = typeof value === 'string' ? DATE.exec(value) : null;
  if (!match || match[1].startsWith('0000-') || !Number.isFinite(Date.parse(match[0]))) {
    return false;
  }
  return new Date(match[1]).toISOString().slice(0, 10) === match[1];
}

export function isFrequency(value: unknown) {
  return value === 'daily' || value === 'weekly' || value === 'monthly' || value === 'yearly' || value === 'one-time';
}

export function isCategory(value: unknown) {
  return typeof value === 'string' && [
    'food', 'transportation', 'accommodation', 'books', 
    'entertainment', 'utilities', 'healthcare', 'education', 
    'miscellaneous',
  ].includes(value);
}

export function isOptionalDescription(value: unknown) {
  return value == null || (typeof value === 'string' && !value.includes('\0'));
}