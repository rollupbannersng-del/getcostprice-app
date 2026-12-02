import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { SITE_HOST, TOOLS } from './config';

/** Pages on the site that are not articles and should open in the browser. */
const NON_ARTICLE_PREFIXES = ['/wp-', '/category/', '/tag/', '/author/', '/page/', '/feed'];
const INFO_SLUGS = new Set(['about', 'contact', 'privacy-policy', 'disclaimer', 'terms-and-conditions', 'refund_returns', 'tools']);

/**
 * Decide where a tapped link should go:
 *  - site articles open inside the app,
 *  - calculators open in the in-app tool screen,
 *  - everything else (sources, partner sites) opens in the in-app browser.
 */
export function openLink(url: string) {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return;
  }
  if (parsed.protocol === 'mailto:' || parsed.protocol === 'tel:') {
    WebBrowser.openBrowserAsync(url).catch(() => {});
    return;
  }
  const isSite = parsed.hostname === SITE_HOST || parsed.hostname === `www.${SITE_HOST}`;
  if (isSite) {
    const path = parsed.pathname;
    const segments = path.split('/').filter(Boolean);
    const last = segments[segments.length - 1];
    if (segments[0] === 'tools' && last && TOOLS.some((t) => t.slug === last)) {
      router.push({ pathname: '/tool/[slug]', params: { slug: last } });
      return;
    }
    const isInfo = last !== undefined && INFO_SLUGS.has(last);
    const isNonArticle = NON_ARTICLE_PREFIXES.some((p) => path.startsWith(p));
    if (last && !isInfo && !isNonArticle && segments[0] !== 'tools') {
      router.push({ pathname: '/article/[id]', params: { id: '0', slug: last } });
      return;
    }
  }
  WebBrowser.openBrowserAsync(url, { controlsColor: '#d62828', toolbarColor: '#ffffff' }).catch(() => {});
}
