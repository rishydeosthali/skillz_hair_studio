import FadeIn from "./FadeIn";
import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { CLIENT_REVIEWS, GOOGLE_REVIEWS_SEARCH_URL } from "@/data/booksyReviews";

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0] ?? "?").slice(0, 2).toUpperCase();
}

const AVATAR_GRADIENTS = [
  "from-[#c9a227] to-[#7a5c1a]",
  "from-[#4a6fa5] to-[#2d4a7c]",
  "from-[#6b5b95] to-[#3d3558]",
  "from-[#2d6a4f] to-[#1b4332]",
  "from-[#9c4a6b] to-[#5c2d42]",
  "from-[#5c677d] to-[#343a46]",
] as const;

function ReviewCard({
  review,
  index,
  featured,
}: {
  review: (typeof CLIENT_REVIEWS)[number];
  index: number;
  featured?: boolean;
}) {
  const grad = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];

  return (
    <FadeIn delay={index * 0.05}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-card to-card/70 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.85)] backdrop-blur-sm transition-all duration-500 hover:shadow-[0_28px_70px_-28px_rgba(212,175,55,0.08)]",
          featured
            ? "border-primary/25 p-8 hover:border-primary/40 md:p-9"
            : "border-border/50 p-7 hover:border-primary/25 md:p-8",
        )}
      >
        <div
          className={cn(
            "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent opacity-60 transition-opacity duration-500 group-hover:via-primary/55",
            featured && "h-[2px] via-primary/50",
          )}
        />

        <div className={cn("mb-5 flex gap-4", featured && "mb-6 gap-5")}>
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-semibold tracking-tight text-white shadow-lg ring-2 ring-white/10",
              featured ? "h-14 w-14 text-base" : "h-12 w-12 text-[13px]",
              `bg-gradient-to-br ${grad}`,
            )}
            aria-hidden
          >
            {initials(review.name)}
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p
                  className={cn(
                    "truncate font-display font-semibold leading-tight text-foreground",
                    featured ? "text-lg" : "text-[15px]",
                  )}
                >
                  {review.name}
                </p>
                {review.meta ? (
                  <p className="mt-1 font-body text-[11px] leading-snug text-muted-foreground/75">
                    {review.meta}
                  </p>
                ) : null}
              </div>
              <span className="rounded-full border border-border/60 bg-background/60 px-2.5 py-1 font-body text-[9px] uppercase tracking-[0.22em] text-muted-foreground/70">
                Google
              </span>
            </div>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <div
            className="flex items-center gap-1"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: review.rating }).map((_, j) => (
              <Star
                key={j}
                className={cn(
                  "fill-[#fbbc04] text-[#fbbc04] drop-shadow-[0_0_6px_rgba(251,188,4,0.35)]",
                  featured ? "h-4 w-4" : "h-[15px] w-[15px]",
                )}
                strokeWidth={0}
              />
            ))}
          </div>
          <span className="font-body text-[11px] text-muted-foreground/70">{review.date}</span>
          {review.context ? (
            <span className="rounded-full border border-primary/15 bg-primary/10 px-2.5 py-1 font-body text-[10px] text-primary/85">
              {review.context}
            </span>
          ) : null}
        </div>

        <blockquote className="relative flex-1">
          <p
            className={cn(
              "font-body leading-[1.75] tracking-[0.01em] text-secondary-foreground/85",
              featured ? "text-base md:text-[17px] md:leading-[1.8]" : "text-[14px] md:text-[15px]",
            )}
          >
            {review.text}
          </p>
        </blockquote>

        {featured ? (
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border/50 pt-6">
            <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-body text-[9px] font-medium uppercase tracking-[0.2em] text-primary/90">
              Most detailed
            </span>
            <span className="font-body text-[10px] uppercase tracking-[0.2em] text-muted-foreground/50">
              Reviewed on Google
            </span>
          </div>
        ) : (
          <div className="mt-6 flex items-center gap-2 border-t border-border/40 pt-5 font-body text-[10px] uppercase tracking-[0.18em] text-muted-foreground/45">
            <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
            Verified public review
          </div>
        )}
      </motion.article>
    </FadeIn>
  );
}

const ReviewsSection = () => {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden px-6 py-24 md:px-12 md:py-28 lg:px-20 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.08]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[min(100%,720px)] -translate-x-1/2 rounded-full bg-primary/[0.04] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <FadeIn>
          <div className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
            <div className="mb-5 flex items-center justify-center gap-3">
              <div className="gold-line h-px w-12" />
              <span className="font-body text-[10px] uppercase tracking-[0.45em] text-primary/85">
                Client feedback
              </span>
              <div className="gold-line h-px w-12" />
            </div>
            <h2 className="editorial-heading text-balance text-4xl uppercase leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[clamp(2.75rem,5vw,4rem)]">
              Real reviews from <span className="italic text-primary/85">the shop</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg font-body text-sm leading-relaxed text-muted-foreground">
              Pulled from public Google feedback and shaped to fit the site without sounding scripted.{" "}
              <a
                href={GOOGLE_REVIEWS_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary underline-offset-4 transition-colors hover:text-primary/80 hover:underline"
              >
                See the full feed
                <ExternalLink className="h-3 w-3 shrink-0 opacity-80" />
              </a>
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-6">
          {CLIENT_REVIEWS.map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
