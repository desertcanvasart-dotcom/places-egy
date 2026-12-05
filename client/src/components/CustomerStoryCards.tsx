import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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

/** Where a story happened: "District 5, New Cairo". */
export function storyPlace(story: CustomerStory, isAr: boolean) {
  const area = AREA_NAMES[story.area][isAr ? "ar" : "en"];
  return story.project ? (
    <>
      <bdi>{story.project}</bdi>
      {isAr ? "، " : ", "}
      {area}
    </>
  ) : (
    area
  );
}

/**
 * One story card (5 Dec redesign): soft panel, photo set inside it, then the
 * client and the result in large type. No white box, no border.
 */
export function CustomerStoryCard({ story, large = false }: { story: CustomerStory; large?: boolean }) {
  const { isAr, href } = useLang();
  const lang = isAr ? "ar" : "en";
  const text = story[lang];
  const client = isAr ? story.client.nameAr ?? story.client.name : story.client.name;

  return (
    <Link
      href={href(storyPath(story))}
      className={`group flex h-full flex-col rounded-[1.75rem] bg-surface p-2.5 transition-colors duration-300 hover:bg-[#E8E1D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        large ? "lg:grid lg:grid-cols-[1.35fr_1fr] lg:gap-4" : ""
      }`}
    >
      <div className={`relative overflow-hidden rounded-[1.3rem] bg-muted ${large ? "aspect-[4/3] lg:aspect-auto lg:min-h-[26rem]" : "aspect-[4/3]"}`}>
        {story.image && (
          <img
            src={story.image}
            alt=""
            aria-hidden
            loading={large ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
        {story.client.logo && (
          <span className="absolute bottom-3 start-3 flex h-11 w-24 items-center justify-center rounded-xl bg-white/95 p-2">
            <img src={story.client.logo} alt={client} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
          </span>
        )}
      </div>
      <div className={`flex flex-1 flex-col ${large ? "px-4 pb-5 pt-6 lg:px-6 lg:py-8" : "px-4 pb-5 pt-6"}`}>
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-accent">{NEED_LABELS[story.need][lang]}</span>
          <span className="mx-2 text-primary/25" aria-hidden>/</span>
          {storyPlace(story, isAr)}
        </p>
        <h3 className={`mt-3 font-serif font-semibold leading-[1.1] tracking-[-0.02em] text-primary ${large ? "text-3xl md:text-[2.6rem]" : "text-[1.65rem]"}`}>
          {client}
        </h3>
        <p className={`mt-3 leading-relaxed text-primary/70 ${large ? "text-lg md:text-xl max-w-md" : "text-base"}`}>{text.result}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-7">
          <span className="font-serif text-2xl font-semibold tracking-[-0.02em] text-primary">
            <bdi>{sizeLabel(story, lang)}</bdi>
          </span>
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-colors duration-300 group-hover:bg-accent">
            <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
            <span className="sr-only">{HUB_COPY[lang].cardCta}</span>
          </span>
        </div>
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
    <section className={`py-16 md:py-24 ${className}`}>
      <div className="container mx-auto px-6 md:px-10 max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-xl text-3xl md:text-[2.6rem] font-serif font-semibold leading-[1.08] tracking-[-0.02em] text-primary text-balance">
            {title ?? (isAr ? "شركات ساعدناها في العثور على مكاتبها" : "Companies we helped find their offices")}
          </h2>
          <Link href={href(STORIES_HUB)} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors">
            {isAr ? "كل قصص العملاء" : "All customer stories"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <CustomerStoryCard key={s.slug} story={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
