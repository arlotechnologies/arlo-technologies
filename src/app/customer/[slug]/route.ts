export function GET() {
  return new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | Arlo Technologies</title><main><h1>Page not found</h1><p>This page is no longer published.</p><p><a href="/case-study">View client projects</a></p></main></html>',
    { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } },
  );
}
