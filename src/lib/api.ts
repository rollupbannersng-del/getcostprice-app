import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASES } from './config';
import { decodeEntities, toPlainText } from './html';

export type PostSummary = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  link: string;
  image?: string;
  categories: number[];
};

export type Post = PostSummary & { html: string };

export type Category = { id: number; name: string; count: number; parent: number };

type Page<T> = { items: T[]; totalPages: number };

const CACHE_PREFIX = 'gcp-cache:';
const TIMEOUT_MS = 15000;

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * GET a REST path, trying each API base in turn. Successful responses are
 * cached so the app keeps working offline with the last data it saw.
 */
async function getJSON<T>(path: string): Promise<{ data: T; totalPages: number }> {
  let lastError: unknown;
  for (const base of API_BASES) {
    try {
      const res = await fetchWithTimeout(base + path);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as T;
      const totalPages = Number(res.headers.get('x-wp-totalpages') ?? '1') || 1;
      AsyncStorage.setItem(CACHE_PREFIX + path, JSON.stringify({ data, totalPages })).catch(() => {});
      return { data, totalPages };
    } catch (e) {
      lastError = e;
    }
  }
  const cached = await AsyncStorage.getItem(CACHE_PREFIX + path).catch(() => null);
  if (cached) return JSON.parse(cached);
  throw lastError instanceof Error ? lastError : new Error('Network error');
}

type RawPost = {
  id: number;
  slug: string;
  date: string;
  link: string;
  categories?: number[];
  title: { rendered: string };
  excerpt?: { rendered: string };
  content?: { rendered: string };
  _embedded?: { 'wp:featuredmedia'?: Array<{ source_url?: string; media_details?: { sizes?: Record<string, { source_url: string }> } }> };
};

function pickImage(raw: RawPost, prefer: string[]): string | undefined {
  const media = raw._embedded?.['wp:featuredmedia']?.[0];
  if (!media) return undefined;
  const sizes = media.media_details?.sizes ?? {};
  for (const key of prefer) if (sizes[key]?.source_url) return sizes[key].source_url;
  return media.source_url;
}

function toSummary(raw: RawPost): PostSummary {
  return {
    id: raw.id,
    slug: raw.slug,
    title: decodeEntities(raw.title.rendered),
    excerpt: toPlainText(raw.excerpt?.rendered ?? ''),
    date: raw.date,
    link: raw.link,
    image: pickImage(raw, ['jnews-350x250', 'medium_large', 'jnews-360x180', 'medium']),
    categories: raw.categories ?? [],
  };
}

const LIST_FIELDS = '_fields=id,slug,date,link,categories,title,excerpt,featured_media,_links,_embedded&_embed=wp:featuredmedia';

export async function getPosts(opts: { page?: number; category?: number; search?: string; perPage?: number }): Promise<Page<PostSummary>> {
  const params = [`per_page=${opts.perPage ?? 15}`, `page=${opts.page ?? 1}`, LIST_FIELDS];
  if (opts.category) params.push(`categories=${opts.category}`);
  if (opts.search) params.push(`search=${encodeURIComponent(opts.search)}`);
  const { data, totalPages } = await getJSON<RawPost[]>(`/posts?${params.join('&')}`);
  return { items: data.map(toSummary), totalPages };
}

function toPost(raw: RawPost): Post {
  const summary = toSummary(raw);
  return {
    ...summary,
    image: pickImage(raw, ['jnews-featured-750', 'medium_large', 'large']) ?? summary.image,
    html: raw.content?.rendered ?? '',
  };
}

export async function getPost(id: number): Promise<Post> {
  const { data } = await getJSON<RawPost>(`/posts/${id}?_embed=wp:featuredmedia`);
  return toPost(data);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const { data } = await getJSON<RawPost[]>(`/posts?slug=${encodeURIComponent(slug)}&_embed=wp:featuredmedia`);
  return data[0] ? toPost(data[0]) : null;
}

export async function getSubcategories(parent: number): Promise<Category[]> {
  const { data } = await getJSON<Array<{ id: number; name: string; count: number; parent: number }>>(
    `/categories?parent=${parent}&per_page=100&hide_empty=true&_fields=id,name,count,parent`,
  );
  return data.map((c) => ({ ...c, name: decodeEntities(c.name) }));
}
