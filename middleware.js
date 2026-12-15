// Google Search Console HTML-file verification.
//
// Vercel's `cleanUrls: true` redirects every `.html` request (308) to its
// extensionless path, which can break Google's exact-file verification check.
// Edge Middleware runs before cleanUrls, so this route returns the token file
// with HTTP 200 at the exact URL Google requests. The same file also lives in
// public/ so the extensionless URL keeps working.
//
// Keep plain string literals here: Vercel statically analyses the `config`
// export and rejects template literals. Do not remove this file or Google
// verification may be invalidated.

const VERIFICATION_FILE = 'googled800d482789fd72e.html'
const VERIFICATION_BODY = 'google-site-verification: googled800d482789fd72e.html'

export const config = {
  matcher: '/googled800d482789fd72e.html',
}

export default function middleware() {
  return new Response(VERIFICATION_BODY, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  })
}
