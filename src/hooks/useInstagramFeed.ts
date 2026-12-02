import { useEffect, useState } from 'react';
import { FALLBACK_POSTS } from '../data/instagramFallback';
import type { InstagramPost } from '../types/instagram';

const DEFAULT_FEED_URL = 'https://feeds.behold.so/1MK1c0vjKNKz6wYPTXnz';
const CACHE_KEY = 'contacvs_ig_feed';
const CACHE_TTL_MS = 30 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 5000;

const MEDIA_TYPES = new Set<InstagramPost['mediaType']>([
  'IMAGE',
  'VIDEO',
  'CAROUSEL_ALBUM',
]);

interface BeholdSize {
  mediaUrl?: string;
}

interface BeholdPost {
  id?: string | number;
  caption?: string;
  permalink?: string;
  mediaType?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  timestamp?: string;
  sizes?: {
    medium?: BeholdSize;
  };
}

interface CacheEntry {
  savedAt: number;
  posts: InstagramPost[];
}

function feedUrlFromEnv(): string {
  const configured = import.meta.env.VITE_BEHOLD_FEED_URL;
  if (typeof configured === 'string' && configured.trim()) {
    return configured.trim();
  }
  return DEFAULT_FEED_URL;
}

function isInstagramPost(value: unknown): value is InstagramPost {
  if (!value || typeof value !== 'object') return false;
  const post = value as InstagramPost;
  return (
    typeof post.id === 'string' &&
    typeof post.caption === 'string' &&
    typeof post.mediaUrl === 'string' &&
    typeof post.permalink === 'string' &&
    MEDIA_TYPES.has(post.mediaType) &&
    typeof post.timestamp === 'string'
  );
}

function readCache(): InstagramPost[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry;
    if (!parsed || typeof parsed.savedAt !== 'number' || !Array.isArray(parsed.posts)) {
      return null;
    }
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    const posts = parsed.posts.filter(isInstagramPost).slice(0, 3);
    return posts.length > 0 ? posts : null;
  } catch {
    return null;
  }
}

function writeCache(posts: InstagramPost[]): void {
  if (typeof window === 'undefined' || posts.length === 0) return;
  try {
    const entry: CacheEntry = { savedAt: Date.now(), posts };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // sessionStorage can be unavailable in private mode; the feed still renders.
  }
}

function extractRawPosts(payload: unknown): BeholdPost[] {
  if (Array.isArray(payload)) return payload as BeholdPost[];
  if (payload && typeof payload === 'object' && Array.isArray((payload as { posts?: unknown }).posts)) {
    return (payload as { posts: BeholdPost[] }).posts;
  }
  return [];
}

function pickMediaUrl(post: BeholdPost): string {
  if (post.mediaType === 'VIDEO') {
    return post.thumbnailUrl || post.mediaUrl || '';
  }
  return post.sizes?.medium?.mediaUrl || post.mediaUrl || '';
}

export function normalizeBeholdFeed(payload: unknown): InstagramPost[] {
  const normalized = extractRawPosts(payload)
    .map((post): InstagramPost | null => {
      const mediaType = MEDIA_TYPES.has(post.mediaType as InstagramPost['mediaType'])
        ? (post.mediaType as InstagramPost['mediaType'])
        : 'IMAGE';
      const id = post.id != null ? String(post.id) : '';
      if (!id) return null;
      return {
        id,
        caption: typeof post.caption === 'string' ? post.caption : '',
        mediaUrl: pickMediaUrl({ ...post, mediaType }),
        permalink: typeof post.permalink === 'string' ? post.permalink : '',
        mediaType,
        timestamp: typeof post.timestamp === 'string' ? post.timestamp : '',
      };
    })
    .filter((post): post is InstagramPost => post !== null);

  return normalized
    .sort((a, b) => {
      const aTime = Date.parse(a.timestamp);
      const bTime = Date.parse(b.timestamp);
      if (Number.isNaN(aTime) && Number.isNaN(bTime)) return 0;
      if (Number.isNaN(aTime)) return 1;
      if (Number.isNaN(bTime)) return -1;
      return bTime - aTime;
    })
    .slice(0, 3);
}

export function useInstagramFeed(): { posts: InstagramPost[]; loading: boolean } {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setPosts(cached);
      setLoading(false);
      return;
    }

    let active = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    const load = async () => {
      try {
        const response = await fetch(feedUrlFromEnv(), { signal: controller.signal });
        if (!response.ok) throw new Error(`Feed request failed: ${response.status}`);
        const payload: unknown = await response.json();
        const nextPosts = normalizeBeholdFeed(payload);
        if (!active) return;
        if (nextPosts.length === 0) {
          setPosts(FALLBACK_POSTS);
          return;
        }
        writeCache(nextPosts);
        setPosts(nextPosts);
      } catch {
        if (!active) return;
        setPosts(FALLBACK_POSTS);
      } finally {
        window.clearTimeout(timeoutId);
        if (active) setLoading(false);
      }
    };

    void load();

    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, []);

  return { posts, loading };
}
