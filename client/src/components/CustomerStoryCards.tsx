import { Link } from "wouter";
import { ArrowRight, MapPin } from "lucide-react";
import { useLang } from "@/lib/ui-text";
import {
  AREA_NAMES,
  HUB_COPY,
  NEED_LABELS,
  STORIES_HUB,
  type CustomerStory,
  sizeLabel,
  storiesFor,
  storyPath,
} from "@/lib/customer-stories";

/** One story card: photo, client, size + area, one-line result. */
export function CustomerStoryCard({ story }: { story: CustomerStory }) {
  const { isAr, href } = useLang();
  const lang = isAr ? "ar" : "en";
  const text = story[lang];
  const client = isAr ? story.client.nameAr ?? story.client.name : story.client.name;
  return (
    <Link
      href={href(storyPath(story))}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-primary/[0.07] transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[16/9] bg-muted">
        {story.image && <img src={story.image} alt="" aria-hidden loading="lazy" decoding="async" className="h-full w-full object-cover" />}
        {story.client.logo && (
          <span className="absolute bottom-3 start-3 flex h-12 w-24 items-center justify-center rounded-lg bg-white/95 p-2 shadow-sm">
            <img src={story.client.logo} alt={client} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">{NEED_LABELS[story.need][lang]}</p>
        <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-primary">{client}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
          <span>
            <bdi>{sizeLabel(story, lang)}</bdi> · {story.project ? <bdi>{story.project}</bdi> : null}
            {story.project ? (isAr ? "، " : ", ") : null}
            {AREA_NAMES[story.area][lang]}
          </span>
        </p>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-primary/80">{text.result}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-accent transition-colors">
          {HUB_COPY[lang].cardCta}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

/**
 * "Customer Stories" band for other pages (area, project, developer, tenant
 * representation). Renders nothing until the section is live, or when no story
 * matches the filter.
 */
export function CustomerStoriesBand({
  filter = {},
  exclude,
  title,
  className = "",
}: {
  filter?: { area?: string; project?: string; developer?: string };
  exclude?: string;
  title?: string;
  className?: string;
}) {
  const { isAr, href } = useLang();
  const stories = storiesFor(filter, import.meta.env.DEV).filter((s) => s.slug !== exclude).slice(0, 3);
  if (!stories.length) return null;
  return (
    <section className={`py-14 md:py-20 ${className}`}>
      <div className="container mx-auto px-6 md:px-10 max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
            {title ?? (isAr ? "شركات ساعدناها في العثور على مكاتبها" : "Companies we helped find their offices")}
          </h2>
          <Link href={href(STORIES_HUB)} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors">
            {isAr ? "كل قصص العملاء" : "All customer stories"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <CustomerStoryCard key={s.slug} story={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
