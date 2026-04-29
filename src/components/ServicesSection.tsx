import FadeIn from "./FadeIn";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BOOKSY_BUSINESS_URL, BOOKSY_SERVICES } from "@/data/booksyServices";

/** One shop photo per service — unique shots from the portfolio */
const SERVICE_IMAGES = [
  "/skillz/sk05.jpg",   // Men's Haircut — curly top skin fade
  "/skillz/sk10.jpg",   // Men's Haircut with Beard — kid's clean fade
  "/skillz/sk03.jpeg",  // Beard Shaping — waves + beard blend
  "/skillz/sk04.jpeg",  // Full Service — artistic design cut
] as const;

function ServiceCard({
  service,
  image,
  index,
}: {
  service: (typeof BOOKSY_SERVICES)[number];
  image: string;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <FadeIn delay={index * 0.07}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        className="group relative flex h-full flex-col overflow-hidden border border-border/60 bg-card transition-colors duration-300 hover:border-primary/30"
      >
        {/* ── Image ── */}
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <img
            src={image}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading={index < 2 ? "eager" : "lazy"}
            draggable={false}
          />
          {/* gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

          {/* number — bottom-left of image */}
          <span className="absolute bottom-4 left-5 font-[family-name:var(--font-editorial)] text-4xl font-light italic text-primary/80">
            {num}
          </span>

          {/* save badge — top-right */}
          <span className="absolute right-4 top-4 rounded-full border border-primary/25 bg-black/60 px-3 py-1 font-body text-[9px] uppercase tracking-[0.2em] text-primary/80 backdrop-blur-sm">
            Save up to 10%
          </span>
        </div>

        {/* ── Body ── */}
        <div className="flex flex-1 flex-col px-7 pb-7 pt-5 md:px-8 md:pb-8 md:pt-6">
          {/* title + book */}
          <div className="mb-3 flex items-start justify-between gap-4">
            <h3 className="editorial-heading text-xl uppercase leading-tight tracking-tight text-foreground md:text-2xl">
              {service.title}
            </h3>
            <a
              href={BOOKSY_BUSINESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex shrink-0 items-center gap-1 font-body text-[9px] font-semibold uppercase tracking-[0.28em] text-primary/70 transition-colors hover:text-primary"
              onClick={(e) => e.stopPropagation()}
            >
              Book
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {/* description */}
          <p className="mb-6 flex-1 font-body text-sm leading-relaxed text-muted-foreground">
            {service.description}
          </p>

          {/* price + duration */}
          <div className="flex items-baseline gap-2 border-t border-border/50 pt-5">
            <span className="font-[family-name:var(--font-radiant)] text-2xl font-extralight tracking-tight text-primary">
              {service.price}
            </span>
            <span className="font-body text-[11px] text-muted-foreground/55 line-through">
              {service.listPrice}
            </span>
            <span className="ml-auto font-body text-[10px] uppercase tracking-[0.25em] text-muted-foreground/50">
              {service.duration}
            </span>
          </div>
        </div>

        {/* animated bottom gold line */}
        <div className="gold-line absolute bottom-0 left-0 h-[1.5px] w-0 transition-all duration-500 group-hover:w-full" />
      </motion.article>
    </FadeIn>
  );
}

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden px-6 pb-24 pt-16 md:px-12 md:pb-28 md:pt-20 lg:px-20 lg:pb-32 lg:pt-24"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-primary/[0.03] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-primary/[0.025] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* heading */}
        <FadeIn>
          <div className="mx-auto mb-14 max-w-4xl text-center md:mb-16">
            <div className="mb-4 flex items-center justify-center gap-3">
              <div className="gold-line h-px w-10" />
              <span className="font-body text-[10px] uppercase tracking-[0.4em] text-primary/80">
                Services
              </span>
              <div className="gold-line h-px w-10" />
            </div>
            <h2 className="editorial-heading text-balance text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[clamp(2.75rem,5vw,4.25rem)]">
              WHAT WE DO
            </h2>
            <p className="font-editorial mt-3 text-xl italic text-primary/75 md:text-2xl">
              Seattle, WA
            </p>
          </div>
        </FadeIn>

        {/* 2 × 2 grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {BOOKSY_SERVICES.map((service, i) => (
            <ServiceCard
              key={service.title}
              service={service}
              image={SERVICE_IMAGES[i]}
              index={i}
            />
          ))}
        </div>

        {/* bottom CTA strip */}
        <FadeIn delay={0.35}>
          <div className="mt-10 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-6">
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-muted-foreground/60">
              All services bookable online · No hidden fees
            </p>
            <div className="hidden h-px w-10 bg-border sm:block" />
            <a
              href={BOOKSY_BUSINESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-primary transition-colors hover:text-primary/70"
            >
              View all on theCut
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default ServicesSection;
