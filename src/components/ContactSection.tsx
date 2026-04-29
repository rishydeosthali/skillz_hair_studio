import FadeIn from "./FadeIn";

type ContactCard = {
  eyebrow: string;
  title: string;
  line1: string;
  line2?: string;
  line3?: string;
  tel?: string;
};

const contactCards: ContactCard[] = [
  {
    eyebrow: "Call",
    title: "Call Us",
    line1: "(206) 618-1777",
    line2: "Walk-ins welcome",
    tel: "+12066181777",
  },
  {
    eyebrow: "Visit",
    title: "Visit Us",
    line1: "1537 NE 145th St",
    line2: "Seattle, WA 98155",
  },
];

const hours = [
  { day: "Mon", time: "Closed" },
  { day: "Tue", time: "10:00 AM - 7:00 PM" },
  { day: "Wed", time: "10:00 AM - 7:00 PM" },
  { day: "Thu", time: "10:00 AM - 7:00 PM" },
  { day: "Fri", time: "10:00 AM - 8:00 PM" },
  { day: "Sat", time: "9:00 AM - 6:00 PM" },
  { day: "Sun", time: "11:00 AM - 4:00 PM" },
] as const;

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-secondary/20 px-6 pt-8 pb-24 md:px-12 md:pt-10 md:pb-28 lg:px-20 lg:pt-10 lg:pb-32"
    >
      <div className="absolute inset-0 bg-grid opacity-15" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left heading */}
          <div className="lg:col-span-5">
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 gold-line" />
                <span className="font-body text-[10px] uppercase tracking-[0.4em] text-primary/80">Contact</span>
              </div>
              <h2 className="editorial-heading text-5xl uppercase leading-[1.05] tracking-tight text-foreground md:text-6xl mb-6">
                Plan Your
                <br />
                <span className="italic text-primary/80">Visit</span>
              </h2>
              <p className="max-w-sm font-body text-sm leading-relaxed text-muted-foreground">
                Walk-ins welcome. Book ahead to guarantee your spot. We&apos;re here to make sure you leave
                looking and feeling your best.
              </p>
            </FadeIn>
          </div>

          {/* Right cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {contactCards.map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.1} className="h-full">
                  <div className="group relative flex flex-col overflow-hidden border border-border/70 bg-card px-7 py-8 transition-all duration-500 hover:border-primary/25 hover:bg-secondary/30 md:px-8">
                    <div className="gold-line mb-6 h-px w-10 transition-all duration-500 group-hover:w-16" />
                    <div className="mb-3">
                      <p className="font-body text-[10px] uppercase tracking-[0.3em] text-primary/70">
                        {item.eyebrow}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    {item.tel ? (
                      <a
                        href={`tel:${item.tel}`}
                        className="font-body text-base text-foreground transition-colors hover:text-primary"
                      >
                        {item.line1}
                      </a>
                    ) : (
                      <p className="font-body text-base text-foreground">{item.line1}</p>
                    )}
                    {item.line2 ? (
                      <p className="mt-2 font-body text-sm text-muted-foreground/75">{item.line2}</p>
                    ) : null}
                    {item.line3 ? (
                      <p className="mt-1 font-body text-sm text-muted-foreground/75">{item.line3}</p>
                    ) : null}
                  </div>
                </FadeIn>
              ))}

              <FadeIn delay={0.22} className="h-full">
                <div className="relative h-full min-h-[260px] overflow-hidden border border-primary/20 bg-gradient-to-br from-card via-card to-secondary/30 px-7 py-8 md:px-8">
                  <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full bg-primary/10 blur-3xl" />
                  <div className="relative">
                    <div className="gold-line mb-6 h-px w-12" />
                    <p className="font-body text-[10px] uppercase tracking-[0.3em] text-primary/75">
                      Hours
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                      This Week
                    </h3>
                    <div className="mt-6 space-y-3">
                      {hours.map((entry) => (
                        <div
                          key={entry.day}
                          className="flex items-center justify-between border-b border-border/40 pb-3 last:border-b-0 last:pb-0"
                        >
                          <span className="pr-4 font-body text-sm uppercase tracking-[0.18em] text-muted-foreground/70">
                            {entry.day}
                          </span>
                          <span className="text-right font-body text-sm text-foreground/90">
                            {entry.time}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-6 font-body text-xs text-muted-foreground/65">
                      Placeholder shop hours for now.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
