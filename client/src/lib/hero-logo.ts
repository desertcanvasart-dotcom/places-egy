import { useSyncExternalStore } from "react";

/**
 * Homepage logo hand-off (4 Dec): while the big PLACES wordmark is showing in
 * the hero, the menu bar hides its own small logo and stays see-through. As
 * you scroll, the wordmark shrinks into the bar's logo spot; once it lands,
 * this flips back and the bar's logo takes over.
 */
let big = false;
const subs = new Set<() => void>();

export const heroLogo = {
  get: () => big,
  set(v: boolean) {
    if (big === v) return;
    big = v;
    subs.forEach((f) => f());
  },
  subscribe(f: () => void) {
    subs.add(f);
    return () => {
      subs.delete(f);
    };
  },
};

/** True while the hero wordmark stands in for the menu-bar logo. */
export function useHeroLogoBig() {
  return useSyncExternalStore(heroLogo.subscribe, heroLogo.get, () => false);
}
