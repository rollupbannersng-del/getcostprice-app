import { SITE_URL } from '../lib/config';
import { formatDate } from '../lib/html';

function escapeHtml(s: string) {
  return s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch] as string);
}

/**
 * Wrap a post's rendered HTML in an app-styled page for the article WebView.
 * Styles follow the phone's light/dark setting and keep wide tables scrollable.
 */
export function buildArticleHtml(opts: { title: string; date: string; image?: string; html: string }) {
  const hero = opts.image ? `<img class="hero" src="${escapeHtml(opts.image)}" alt="" />` : '';
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<base href="${SITE_URL}/" />
<style>
  :root { --bg:#ffffff; --text:#1b2433; --muted:#5b6778; --border:#e3e7ee; --soft:#f4f6f9; --accent:#d62828; color-scheme: light dark; }
  @media (prefers-color-scheme: dark) { :root { --bg:#0d1117; --text:#e8edf3; --muted:#9aa5b4; --border:#262d37; --soft:#161b22; --accent:#ef4444; } }
  * { box-sizing: border-box; }
  html, body { margin:0; padding:0; background:var(--bg); color:var(--text); }
  body { font: 17px/1.65 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 0 18px 48px; -webkit-text-size-adjust: 100%; overflow-wrap: break-word; }
  .hero { width: calc(100% + 36px); max-width: none; border-radius: 0; margin: 0 -18px 16px; display:block; aspect-ratio: 16/9; object-fit: cover; background: var(--soft); }
  h1 { font-size: 26px; line-height: 1.25; margin: 8px 0 6px; letter-spacing: -0.01em; }
  .meta { color: var(--muted); font-size: 13px; margin-bottom: 18px; }
  h2 { font-size: 21px; line-height: 1.3; margin: 30px 0 10px; }
  h3 { font-size: 18px; margin: 22px 0 8px; }
  p, li { margin: 0 0 14px; }
  ul, ol { padding-left: 22px; }
  a { color: var(--accent); text-decoration: underline; text-underline-offset: 2px; }
  img { max-width: 100%; height: auto; border-radius: 10px; }
  figure { margin: 18px 0; }
  figcaption, .wp-element-caption { color: var(--muted); font-size: 13px; line-height: 1.45; margin-top: 6px; }
  .wp-block-table { overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 18px 0; border: 1px solid var(--border); border-radius: 10px; }
  table { border-collapse: collapse; width: 100%; min-width: 520px; font-size: 14px; }
  th, td { padding: 9px 11px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }
  th { background: var(--soft); font-weight: 700; }
  blockquote, .wp-block-pullquote blockquote { margin: 18px 0; padding: 4px 16px; border-left: 4px solid var(--accent); color: var(--text); }
  .wp-block-pullquote { margin: 18px 0; }
  .has-background { border-radius: 10px; }
  @media (prefers-color-scheme: dark) { .has-background { background-color: var(--soft) !important; color: var(--text) !important; } }
  .has-small-font-size { font-size: 13px; color: var(--muted); }
  .rank-math-faq-item, .rank-math-list-item { border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; margin: 10px 0; }
  .rank-math-question { margin: 0 0 6px; font-size: 16px; }
  details { border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; margin: 10px 0; }
  summary { font-weight: 600; }
  iframe, script, .jeg_ad, .ads-wrapper { display: none !important; }
</style>
</head><body>
${hero}
<h1>${escapeHtml(opts.title)}</h1>
<div class="meta">GetCostPrice Editorial Team · ${escapeHtml(formatDate(opts.date))}</div>
${opts.html}
<script>
  // Table-of-contents links ("#section") scroll within the article instead of navigating away.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') {
      e.preventDefault();
      var el = document.getElementById(decodeURIComponent(href.slice(1)));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, true);
</script>
</body></html>`;
}

/** CSS injected into calculator pages to hide the website's header, footer and sidebars. */
export const TOOL_PAGE_CLEANUP = `
(function(){
  var css = '.jeg_header_wrapper,.jeg_header,.jeg_navbar_mobile_wrapper,.jeg_navbar_mobile,.jeg_mobile_wrapper,.jeg_bottombar,.jeg_topbar,.jeg_footer,.jeg_sidebar,.jeg_breadcrumbs,.jeg_ad,.jeg_share_button,.jeg_postblock,.jnews_comment_container,.jeg_scroll_to_top,#jeg_off_canvas,.jeg_navbar_wrapper,.jeg_stickybar,.jeg_header_sticky{display:none!important}' +
            'body{padding-top:0!important}.jeg_main{padding-top:8px!important}.jeg_main .container,.jeg_content{padding-left:14px!important;padding-right:14px!important}.jeg_main_content{width:100%!important;max-width:100%!important;flex:0 0 100%!important}';
  var s = document.createElement('style'); s.innerHTML = css;
  (document.head || document.documentElement).appendChild(s);
})();
true;`;
