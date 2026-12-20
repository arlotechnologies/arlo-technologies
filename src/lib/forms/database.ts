import { neon } from '@neondatabase/serverless';

export function formsAvailable() {
  return Boolean(process.env.DATABASE_URL?.trim() && process.env.RATE_LIMIT_SALT?.trim());
}

/** Keep the database URL in server-side environment configuration. */
export function formsDatabase() {
  const url = process.env.DATABASE_URL;
  return url ? neon(url) : null;
}

/** The table comes from the form registry and the fields from the validated schema. */
export async function insertFormRow(
  sql: NonNullable<ReturnType<typeof formsDatabase>>,
  table: string,
  row: Record<string, unknown>,
) {
  const fields = Object.entries(row).filter(([, value]) => value !== undefined);
  const identifiers = fields.map(([name]) => '"' + name.replaceAll('"', '""') + '"').join(', ');
  const placeholders = fields.map((_, index) => '$' + (index + 1)).join(', ');
  const relation = '"' + table.replaceAll('"', '""') + '"';

  await sql.query(
    'insert into website_forms.' + relation + ' (' + identifiers + ') values (' + placeholders + ')',
    fields.map(([, value]) => value),
  );
}
