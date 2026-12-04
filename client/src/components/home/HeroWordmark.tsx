import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { heroCover, heroLogo } from "@/lib/hero-logo";

/*
 * The homepage hero's big PLACES wordmark (4 Dec).
 *
 * Load: the six letters rise from their baseline one after another (CSS,
 * index.css "hero-wordmark"), done in ~1.2 s; the headline and buttons are
 * readable from the first frame.
 * Scroll: the wordmark shrinks and travels into the menu bar's logo spot,
 * locked to the scroll (GSAP ScrollTrigger), then hands over to the bar's own
 * logo (lib/hero-logo.ts). Lenis smooths wheel scrolling on this page only,
 * on mouse/trackpad devices; phones keep native scrolling.
 * Phones and tablets only (4 Dec): on desktop (1024px+) there is no big
 * wordmark; the bar shows its own logo and the whole hero just shrinks into a
 * rounded card as it scrolls away.
 * Less motion: no rise, travel or shrink; the bar's logo comes back once the
 * wordmark has scrolled away.
 *
 * The letters are a vector trace of /images/places-logo.png (same 3750:1150
 * frame, so the hand-off lines up exactly with the bar's logo).
 */
const LETTERS: { letter: string; d: string }[] = [
  { letter: "P", d: "M98 154Q103 154 245 154Q387 154 400 155Q413 156 432 160Q452 163 468 169Q483 174 494 179Q504 183 516 191Q528 198 538 206Q548 213 558 223Q568 233 577 243Q585 253 593 266Q600 278 605 289Q610 300 613 307Q615 313 618 325Q622 337 624 352Q626 367 627 386Q627 405 626 422Q624 438 621 449Q619 460 617 468Q614 475 608 490Q602 505 593 519Q584 533 574 545Q564 557 558 562Q552 568 544 575Q537 581 526 588Q515 595 506 600Q497 605 488 609Q480 612 465 617Q450 622 438 624Q427 626 411 628Q395 629 341 630Q287 630 247 630Q207 631 204 632Q202 633 200 634Q198 635 196 638Q194 642 194 648Q193 653 193 797Q193 940 193 944Q192 948 192 951Q191 953 188 956Q185 958 181 959Q177 960 139 961Q102 961 98 961Q95 960 92 960Q90 959 88 958Q87 956 85 954Q84 952 83 947Q82 942 82 558Q82 173 82 170Q82 167 83 164Q84 162 85 160Q87 158 90 157Q93 155 98 154ZM289 195Q360 195 368 196Q375 196 382 198Q390 200 397 202Q403 204 409 207Q415 210 419 212Q423 215 431 220Q438 225 448 235Q458 244 468 257Q477 270 482 278Q487 286 491 295Q496 305 499 312Q502 320 505 331Q508 342 510 349Q511 357 512 368Q514 380 514 387Q514 393 514 402Q514 412 511 428Q508 445 504 458Q500 470 497 477Q495 483 491 492Q486 500 481 510Q475 519 468 528Q461 537 455 543Q449 550 440 557Q432 564 423 570Q415 575 404 579Q393 584 384 586Q375 588 364 589Q353 590 283 590Q213 590 208 589Q203 588 200 586Q197 583 196 581Q194 578 194 574Q193 570 193 392Q193 215 194 210Q195 205 196 203Q197 202 198 200Q200 199 204 197Q208 196 213 195Q218 195 289 195Z" },
  { letter: "L", d: "M725 154Q728 154 768 154Q807 154 809 155Q812 156 814 157Q815 158 817 160Q818 162 819 165Q820 168 820 526Q820 883 821 894Q821 905 821 908Q822 910 823 912Q825 915 827 916Q828 918 831 918Q833 920 839 920Q845 920 1134 920Q1423 920 1428 921Q1432 922 1435 924Q1438 927 1442 932Q1445 936 1448 942Q1450 948 1450 951Q1450 953 1448 956Q1446 958 1443 959Q1440 960 1434 961Q1428 961 1081 961Q733 961 727 960Q720 960 717 957Q714 955 712 952Q710 948 710 944Q710 940 710 557Q710 173 710 170Q710 167 711 164Q712 162 714 160Q715 158 718 156Q721 155 725 154Z" },
  { letter: "A", d: "M1180 154Q1185 154 1222 154Q1260 154 1265 156Q1270 157 1272 158Q1274 160 1276 162Q1278 165 1471 553Q1663 942 1664 945Q1666 948 1665 952Q1665 955 1663 956Q1662 958 1658 959Q1655 960 1611 961Q1567 961 1562 960Q1558 960 1554 957Q1550 955 1547 952Q1545 948 1542 944Q1540 940 1486 827Q1431 713 1425 702Q1420 691 1418 687Q1415 683 1412 680Q1408 677 1404 675Q1400 674 1249 674Q1098 674 1090 674Q1083 675 1080 676Q1078 677 1076 679Q1073 681 1070 686Q1066 692 1026 779Q985 867 983 868Q982 870 979 872Q977 874 972 875Q967 876 962 876Q957 877 953 876Q950 876 948 874Q945 873 944 872Q943 870 943 868Q942 865 944 861Q945 857 1079 567Q1214 277 1214 272Q1215 267 1214 262Q1212 257 1190 213Q1169 170 1168 168Q1168 165 1168 162Q1168 160 1170 158Q1172 157 1174 156Q1176 155 1180 154ZM1241 332Q1243 332 1245 333Q1247 334 1250 340Q1254 345 1314 468Q1375 590 1380 601Q1386 612 1387 616Q1388 620 1388 622Q1388 625 1387 627Q1386 628 1384 630Q1382 631 1378 632Q1375 632 1314 633Q1253 633 1183 633Q1113 632 1109 631Q1105 630 1104 628Q1102 627 1102 624Q1101 622 1102 618Q1102 615 1106 607Q1110 598 1165 479Q1221 360 1226 349Q1232 338 1233 336Q1235 334 1237 333Q1238 332 1241 332Z" },
  { letter: "C", d: "M2453 647Q2457 652 2457 656Q2457 660 2452 678Q2447 697 2438 718Q2430 738 2422 756Q2413 773 2402 790Q2392 808 2382 821Q2372 834 2361 846Q2350 858 2336 872Q2322 885 2306 897Q2291 908 2276 917Q2262 926 2246 934Q2230 942 2212 949Q2195 956 2177 961Q2158 967 2138 970Q2118 974 2103 976Q2088 977 2072 977Q2055 978 2041 977Q2027 977 2013 975Q2000 974 1980 970Q1960 966 1942 960Q1925 955 1905 947Q1885 939 1870 931Q1854 923 1842 916Q1830 908 1813 896Q1797 883 1783 871Q1770 859 1758 846Q1747 833 1737 820Q1727 806 1718 792Q1709 778 1701 763Q1693 748 1687 732Q1680 717 1676 704Q1672 692 1667 672Q1662 652 1658 624Q1654 597 1654 575Q1653 553 1654 532Q1655 512 1659 485Q1663 458 1669 435Q1675 412 1679 402Q1682 392 1688 379Q1693 367 1702 350Q1710 333 1721 317Q1732 300 1745 284Q1758 268 1766 260Q1773 253 1782 245Q1790 237 1798 230Q1807 224 1815 218Q1823 212 1835 204Q1847 196 1856 192Q1864 187 1875 182Q1885 176 1898 171Q1911 165 1929 159Q1947 153 1968 148Q1988 143 2010 141Q2032 138 2050 138Q2067 137 2085 138Q2103 139 2119 141Q2134 143 2152 147Q2170 152 2188 157Q2205 163 2219 168Q2233 174 2248 182Q2263 189 2275 196Q2286 203 2302 214Q2317 225 2330 237Q2344 248 2355 260Q2366 272 2377 284Q2387 297 2397 312Q2407 327 2417 345Q2427 363 2431 372Q2435 382 2435 384Q2435 387 2434 390Q2432 393 2430 395Q2428 398 2425 400Q2422 402 2388 423Q2353 445 2349 446Q2345 448 2342 448Q2338 447 2336 445Q2334 443 2332 442Q2331 440 2321 420Q2311 400 2300 381Q2289 362 2281 350Q2274 338 2264 326Q2255 313 2246 302Q2237 291 2224 277Q2210 263 2201 255Q2192 246 2176 235Q2161 223 2148 215Q2135 207 2121 200Q2107 192 2092 187Q2077 181 2062 177Q2047 173 2035 171Q2023 169 2010 168Q1997 167 1982 168Q1967 168 1955 170Q1943 172 1927 176Q1910 181 1900 185Q1890 189 1878 195Q1867 201 1856 208Q1845 216 1833 226Q1822 236 1811 247Q1801 258 1794 267Q1788 275 1780 288Q1772 302 1766 315Q1760 328 1755 340Q1751 352 1747 370Q1742 388 1741 400Q1739 412 1738 428Q1737 445 1737 459Q1738 473 1739 490Q1740 507 1744 526Q1747 545 1753 568Q1759 592 1765 609Q1771 627 1776 638Q1780 650 1787 664Q1793 678 1803 698Q1813 718 1827 741Q1840 763 1853 782Q1866 800 1873 808Q1880 817 1888 826Q1896 835 1910 848Q1923 861 1937 872Q1950 883 1961 891Q1972 898 1980 903Q1988 908 1998 913Q2007 918 2016 922Q2025 927 2040 932Q2055 937 2068 940Q2080 943 2099 945Q2118 948 2127 948Q2135 948 2146 947Q2157 946 2171 944Q2186 942 2194 940Q2202 938 2210 935Q2218 932 2226 928Q2233 924 2242 919Q2250 914 2257 908Q2263 903 2270 896Q2276 890 2282 882Q2288 875 2293 868Q2298 860 2305 847Q2312 833 2315 824Q2319 815 2323 802Q2327 790 2333 765Q2338 739 2342 711Q2346 683 2347 680Q2348 677 2350 674Q2352 672 2355 669Q2358 667 2363 665Q2368 663 2405 655Q2442 646 2445 646Q2448 645 2451 646L2453 647Z" },
  { letter: "E", d: "M2551 154Q2557 154 2781 154Q3005 154 3009 154Q3013 154 3017 156Q3020 157 3022 159Q3024 162 3025 165Q3026 168 3026 174Q3026 180 3025 184Q3024 188 3021 191Q3018 193 3015 194Q3012 195 2840 195Q2668 195 2662 196Q2655 197 2652 199Q2648 202 2647 205Q2646 208 2645 212Q2645 215 2645 350Q2645 485 2645 489Q2646 493 2647 497Q2649 500 2652 502Q2655 504 2660 505Q2665 506 2775 506Q2885 507 2888 507Q2892 508 2895 510Q2898 512 2899 514Q2900 517 2901 522Q2902 527 2901 531Q2901 535 2900 538Q2898 541 2896 543Q2893 545 2890 546Q2887 547 2778 547Q2668 547 2663 547Q2658 548 2655 549Q2652 551 2650 552Q2649 553 2648 555Q2647 557 2646 562Q2645 567 2645 641Q2645 715 2645 808Q2645 902 2646 907Q2647 912 2648 914Q2650 916 2652 917Q2653 918 2658 919Q2662 920 2666 920Q2670 920 2839 920Q3008 920 3012 921Q3015 921 3018 922Q3021 923 3023 926Q3025 928 3026 932Q3027 935 3027 941Q3027 947 3025 951Q3024 955 3022 957Q3020 958 3018 959Q3017 960 3012 960Q3008 961 2782 961Q2557 961 2552 961Q2548 960 2546 960Q2543 959 2542 958Q2540 957 2538 955Q2536 953 2535 951Q2534 948 2534 945Q2534 942 2534 558Q2534 175 2534 171Q2535 167 2536 164Q2537 161 2538 159Q2540 158 2543 156Q2545 155 2551 154Z" },
  { letter: "S", d: "M3377 138Q3392 137 3404 138Q3417 138 3431 140Q3445 141 3454 143Q3463 145 3478 149Q3493 153 3504 157Q3515 161 3527 166Q3538 172 3548 177Q3557 183 3565 189Q3574 195 3584 204Q3594 213 3602 222Q3611 232 3618 242Q3625 252 3631 262Q3637 272 3642 284Q3648 297 3652 309Q3656 322 3656 325Q3656 328 3656 331Q3655 333 3654 335Q3652 337 3650 338Q3648 340 3640 343Q3632 347 3628 347Q3623 348 3620 346Q3617 345 3615 342Q3613 340 3609 328Q3606 317 3600 305Q3595 293 3589 283Q3583 273 3577 265Q3571 257 3564 249Q3557 241 3549 234Q3541 227 3532 220Q3523 214 3513 208Q3503 202 3489 196Q3475 190 3462 186Q3448 183 3440 181Q3432 180 3422 178Q3413 177 3404 177Q3395 177 3382 177Q3370 177 3362 178Q3353 179 3344 180Q3335 182 3322 186Q3308 190 3303 192Q3298 194 3289 198Q3280 203 3272 208Q3265 212 3258 219Q3250 225 3245 231Q3240 236 3236 242Q3232 248 3228 257Q3223 265 3222 271Q3220 277 3218 284Q3217 292 3216 301Q3215 310 3216 320Q3216 330 3218 339Q3219 348 3221 357Q3223 365 3227 373Q3230 382 3236 391Q3241 400 3248 408Q3255 416 3265 425Q3275 434 3285 440Q3295 447 3312 456Q3330 466 3375 486Q3420 506 3463 526Q3507 547 3534 562Q3562 578 3573 585Q3585 593 3593 599Q3600 605 3609 612Q3618 620 3625 629Q3633 637 3639 645Q3645 653 3649 661Q3653 668 3655 674Q3657 680 3661 692Q3664 703 3665 712Q3666 720 3666 733Q3667 747 3666 759Q3665 772 3661 787Q3658 802 3654 813Q3650 824 3644 836Q3638 848 3630 859Q3623 870 3615 881Q3606 892 3595 902Q3585 911 3575 919Q3565 927 3554 933Q3543 940 3529 947Q3515 954 3499 959Q3483 965 3472 968Q3460 970 3449 972Q3438 975 3425 976Q3412 977 3396 978Q3380 978 3362 977Q3345 976 3335 975Q3326 973 3312 970Q3298 968 3288 965Q3277 962 3267 958Q3257 954 3246 950Q3236 945 3225 939Q3213 932 3206 927Q3198 922 3188 914Q3179 907 3173 901Q3167 895 3160 888Q3154 882 3145 871Q3136 860 3128 849Q3121 838 3114 826Q3106 813 3100 801Q3094 788 3089 774Q3083 760 3082 757Q3081 753 3080 750Q3080 747 3081 744Q3081 742 3082 740Q3083 738 3085 737Q3087 735 3090 733Q3093 732 3100 730Q3107 728 3109 728Q3112 729 3114 730Q3117 732 3120 737Q3123 742 3133 761Q3142 780 3152 796Q3162 812 3172 826Q3182 840 3195 854Q3208 869 3222 880Q3235 891 3249 900Q3263 908 3277 914Q3290 920 3307 925Q3323 929 3342 932Q3360 934 3369 934Q3378 935 3387 935Q3395 934 3412 932Q3428 930 3447 924Q3465 919 3479 912Q3494 905 3502 900Q3510 895 3515 891Q3520 887 3526 881Q3533 875 3538 869Q3543 863 3546 858Q3549 853 3552 848Q3556 842 3558 834Q3561 827 3562 815Q3564 803 3563 790Q3562 777 3561 767Q3559 757 3555 747Q3552 737 3548 729Q3543 721 3538 713Q3532 704 3524 696Q3516 688 3509 682Q3502 675 3492 668Q3483 662 3470 653Q3457 645 3448 640Q3440 636 3427 629Q3413 623 3401 617Q3388 612 3359 600Q3330 588 3304 577Q3278 566 3260 557Q3242 548 3224 538Q3207 527 3192 516Q3177 504 3170 498Q3164 492 3159 487Q3155 482 3150 476Q3146 470 3141 462Q3136 453 3133 448Q3130 442 3127 432Q3124 423 3122 414Q3120 405 3119 391Q3118 377 3119 364Q3120 352 3122 339Q3124 327 3128 314Q3132 302 3137 291Q3142 280 3148 268Q3155 257 3163 246Q3171 235 3180 226Q3188 216 3198 208Q3207 200 3218 191Q3230 183 3242 176Q3255 168 3266 163Q3277 158 3291 153Q3305 148 3317 146Q3328 143 3345 140Q3362 138 3377 138Z" },
];

// The logo's full frame is 3750 x 1150; the hero shows only the band the
// letters sit in (VB_Y..VB_Y+VB_H), without the empty space above and below.
const VB_W = 3750;
const FULL_H = 1150;
const VB_Y = 130;
const VB_H = 860;
// How small the hero gets on desktop as it scrolls away.
const SHRINK_TO = 0.9;
// The big wordmark and its move into the bar: below 1024px only.
const SMALL = "(max-width: 1023px)";
const DESKTOP = "(min-width: 1024px)";

export function HeroWordmark({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const holdRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Phones: hide the bar's small logo before the first paint. Desktop keeps
  // it (no big wordmark there) but holds the pill until you scroll.
  useLayoutEffect(() => {
    heroLogo.set(window.matchMedia(SMALL).matches);
    heroCover.set(window.matchMedia(DESKTOP).matches);
    return () => {
      heroLogo.set(false);
      heroCover.set(false);
    };
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const hold = holdRef.current;
    const svg = svgRef.current;
    if (!wrap || !hold || !svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;
    let cleanup = () => {};

    // Loaded after first paint so the homepage's first load stays light.
    Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")])
      .then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
        if (!alive) return;
        gsap.registerPlugin(ScrollTrigger);

        // Smooth wheel scrolling (mouse/trackpad only). Paused while a dialog
        // locks the page (Radix sets data-scroll-locked on <body>).
        let lenis: InstanceType<typeof Lenis> | null = null;
        let tick: ((t: number) => void) | null = null;
        let lockWatch: MutationObserver | null = null;
        if (!reduce && window.matchMedia("(pointer: fine)").matches) {
          const l = new Lenis({
            lerp: 0.12,
            allowNestedScroll: true,
            prevent: (node: HTMLElement) => !!node.closest?.("[role=dialog], [data-lenis-prevent]"),
          });
          lenis = l;
          if (import.meta.env.DEV) (window as unknown as { __lenis?: unknown }).__lenis = l;
          l.on("scroll", ScrollTrigger.update);
          tick = (t: number) => l.raf(t * 1000);
          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);
          const sync = () => (document.body.hasAttribute("data-scroll-locked") ? l.stop() : l.start());
          lockWatch = new MutationObserver(sync);
          lockWatch.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });
        }

        // Desktop (4 Dec): the whole hero shrinks into a rounded card as it
        // scrolls away (scale from its bottom edge, so it stays attached to
        // the section below; the top corners round off too). Phones and
        // less-motion keep the hero as it is. No wordmark on desktop.
        const section = wrap.closest("section") as HTMLElement | null;
        // Layout position (ignores CSS transforms, unlike getBoundingClientRect).
        const offset = (el: HTMLElement) => {
          let x = 0;
          let y = 0;
          for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) {
            x += e.offsetLeft;
            y += e.offsetTop;
          }
          return { x, y };
        };
        // Scroll at which the hero has fully left the screen.
        const heroEnd = () => (section ? offset(section).y + section.offsetHeight : 1);

        // How far you scroll before the wordmark lands in the bar.
        const dist = () => Math.round(Math.min(window.innerHeight * 0.45, 400));
        const mm = gsap.matchMedia();
        if (section) {
          mm.add(`${DESKTOP} and (prefers-reduced-motion: no-preference)`, () => {
            gsap.fromTo(
              section,
              { scale: 1, borderTopLeftRadius: 0, borderTopRightRadius: 0 },
              {
                scale: SHRINK_TO,
                borderTopLeftRadius: 40,
                borderTopRightRadius: 40,
                ease: "none",
                transformOrigin: "50% 100%",
                scrollTrigger: { start: 0, end: () => heroEnd(), scrub: true, invalidateOnRefresh: true },
              },
            );
          });
        }
        // Desktop: the pill waits until you've scrolled into the page.
        mm.add(DESKTOP, () => {
          heroLogo.set(false);
          ScrollTrigger.create({
            start: 0,
            end: () => dist(),
            onUpdate: (self) => heroCover.set(self.progress < 1),
            onRefresh: (self) => heroCover.set(self.progress < 1),
          });
          return () => heroCover.set(false);
        });
        // Where the wordmark must be so it sits exactly on the bar's logo
        // (phones: the hero doesn't shrink there).
        const target = () => {
          const nav = document.querySelector<HTMLElement>("[data-nav-logo]");
          const W = wrap.offsetWidth;
          if (!nav || !W) return { x: 0, y: 0, s: 1 };
          const n = nav.getBoundingClientRect();
          const navW = n.width || (n.height * VB_W) / FULL_H;
          // The wordmark's top edge is VB_Y down the bar logo's frame.
          const navTop = n.top + (VB_Y * n.height) / FULL_H;
          const wp = offset(wrap);
          // y is the eased part only; `hold` cancels the page scroll.
          return { x: n.left - wp.x, y: navTop - wp.y, s: navW / W };
        };

        const landed = (p: number) => {
          const big = p < 0.999;
          heroLogo.set(big);
          svg.style.visibility = big ? "" : "hidden";
        };

        // Phones and tablets: the wordmark's move into the bar. Built inside
        // the media query so it's undone if the window grows past 1024px.
        mm.add(SMALL, () => {
          heroLogo.set(true);
          if (reduce) {
            ScrollTrigger.create({
              start: 0,
              end: () => wrap.getBoundingClientRect().bottom + window.scrollY - 80,
              onUpdate: (self) => heroLogo.set(self.progress < 1),
              onRefresh: (self) => heroLogo.set(self.progress < 1),
            });
          } else {
            let t = target();
            gsap.set(svg, { transformOrigin: "0 0" });
            const tl = gsap.timeline({
              scrollTrigger: {
                start: 0,
                end: () => dist(),
                scrub: true,
                invalidateOnRefresh: true,
                onRefreshInit: () => {
                  t = target();
                },
                onUpdate: (self) => landed(self.progress),
                onRefresh: (self) => landed(self.progress),
              },
            });
            // `hold` moves down exactly as far as the page scrolls, so the
            // wordmark stays put on screen; the SVG then shrinks first and rises
            // late, so it never crosses the menu labels at full size.
            tl.fromTo(hold, { y: 0 }, { y: () => dist(), ease: "none" }, 0)
              .fromTo(svg, { x: 0, scale: 1 }, { x: () => t.x, scale: () => t.s, ease: "power2.out" }, 0)
              .fromTo(svg, { y: 0 }, { y: () => t.y, ease: "power2.in" }, 0);
          }
          return () => {
            heroLogo.set(false);
            svg.style.visibility = "";
          };
        });
        // Fonts and the photo can shift the layout after load.
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(() => alive && refresh());

        cleanup = () => {
          window.removeEventListener("load", refresh);
          gsap.set([hold, svg], { clearProps: "transform,visibility" });
          lockWatch?.disconnect();
          if (tick) gsap.ticker.remove(tick);
          lenis?.destroy();
          mm.revert();
        };
      })
      // If the scripts fail to load, give the bar its logo back.
      .catch(() => {
        heroLogo.set(false);
        heroCover.set(false);
      });

    return () => {
      alive = false;
      cleanup();
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden className={cn("hero-wordmark", className)}>
      <div ref={holdRef}>
        <svg
          ref={svgRef}
          viewBox={`0 ${VB_Y} ${VB_W} ${VB_H}`}
          className="block h-auto w-full fill-current [transform-origin:0_0]"
          focusable="false"
        >
          <defs>
            {/* Clip at the baseline so the letters rise out of a line. */}
            <clipPath id="hero-wordmark-clip">
              <rect width={VB_W} height="982" />
            </clipPath>
          </defs>
          <g clipPath="url(#hero-wordmark-clip)">
            {LETTERS.map((l, i) => (
              <path key={l.letter} d={l.d} fillRule="evenodd" style={{ "--i": i } as CSSProperties} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
