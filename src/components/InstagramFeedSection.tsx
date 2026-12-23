import { useState } from 'react';
import { Images, Play } from 'lucide-react';
import { INSTAGRAM_PROFILE_URL } from '../data/instagramFallback';
import { useInstagramFeed } from '../hooks/useInstagramFeed';
import type { InstagramPost } from '../types/instagram';
import { RevealBlock } from './MotionPrimitives';
import { SEASON_CONFIG } from '../config/season';
import { useSeasonalTheme } from '../hooks/useSeasonalTheme';
import { CandyCaneIcon } from './SeasonOrnaments';

function cleanCaption(caption: string): string {
  return caption.replace(/\s+/g, ' ').trim();
}

function formatPostDate(timestamp: string): string {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
    .format(date)
    .replace(/\./g, '')
    .replace(/\s+de\s+/gi, ' ');
}

function PostMedia({ post }: { post: InstagramPost }) {
  const [failed, setFailed] = useState(false);
  const caption = cleanCaption(post.caption);

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-[#18181B]">
      {failed || !post.mediaUrl ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2c2c2c] via-[#18181B] to-[#3d3220] px-6">
          <p className="text-center text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#C5A059]">
            CONTA CVS · @contacvs
          </p>
        </div>
      ) : (
        <img
          src={post.mediaUrl}
          alt={caption || 'Publicación de ContaCVS en Instagram'}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
      )}

      {post.mediaType === 'VIDEO' && (
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
          Reel
        </span>
      )}

      {post.mediaType === 'CAROUSEL_ALBUM' && (
        <span className="absolute top-3 right-3 inline-flex items-center justify-center rounded-full bg-black/55 p-1.5 text-white backdrop-blur-md">
          <Images className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">Carrusel</span>
        </span>
      )}
    </div>
  );
}

function PostCard({ post }: { post: InstagramPost }) {
  const caption = cleanCaption(post.caption);
  const dateLabel = formatPostDate(post.timestamp);
  const href = post.permalink || INSTAGRAM_PROFILE_URL;

  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_12px_36px_rgba(17,17,17,0.06)] ${useSeasonalTheme().christmasActive ? 'transition-colors duration-300 hover:border-[#C5A059]/40' : ''}`}>
      <PostMedia post={post} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        {dateLabel ? (
          <time dateTime={post.timestamp} className="text-xs font-medium tracking-wide text-zinc-500">
            {dateLabel}
          </time>
        ) : null}
        {caption ? (
          <p className="line-clamp-3 break-words text-sm leading-relaxed text-zinc-700">{caption}</p>
        ) : (
          <p className="line-clamp-3 text-sm leading-relaxed text-zinc-500">
            Orientación contable y fiscal de ContaCVS.
          </p>
        )}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-medium text-[#9E2A2B] transition-colors duration-200 hover:text-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
        >
          Ver publicación ↗
        </a>
      </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-black/5 bg-white" aria-hidden="true">
      <div className="aspect-[4/5] animate-pulse bg-zinc-200" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-24 animate-pulse rounded-full bg-zinc-200" />
        <div className="h-3 w-full animate-pulse rounded-full bg-zinc-200" />
        <div className="h-3 w-11/12 animate-pulse rounded-full bg-zinc-200" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-zinc-200" />
      </div>
    </div>
  );
}

export default function InstagramFeedSection() {
  const { posts, loading } = useInstagramFeed();
  const { christmasActive } = useSeasonalTheme();

  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      aria-busy={loading}
      className="bg-[#FAF9F6] py-14 text-[#18181B] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                ACTUALIDAD Y TIPS FISCALES
              </p>
              {christmasActive && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="rounded-full border border-[#C5A059]/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                    {SEASON_CONFIG.badge}
                  </span>
                  <CandyCaneIcon className="h-[18px] w-[18px] shrink-0" />
                </span>
              )}
            </div>
            <h2
              id="instagram-heading"
              className="text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl"
            >
              Últimas publicaciones en Instagram
            </h2>
          </div>
          <a
            href={INSTAGRAM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#C5A059] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] sm:w-auto"
          >
            Seguir @contacvs ↗
          </a>
        </RevealBlock>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
          {loading
            ? [0, 1, 2].map((slot) => <SkeletonCard key={slot} />)
            : posts.map((post, index) => (
                <RevealBlock key={post.id} delay={index * 0.08} className="h-full min-w-0">
                  <PostCard post={post} />
                </RevealBlock>
              ))}
        </div>
      </div>
    </section>
  );
}
