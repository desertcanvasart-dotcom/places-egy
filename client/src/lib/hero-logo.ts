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

/**
 * Desktop homepage (4 Dec): true while the hero still fills the screen, so
 * the "Looking for an office?" pill doesn't land on the hero's buttons.
 */
let cover = false;
const coverSubs = new Set<() => void>();
export const heroCover = {
  get: () => cover,
  set(v: boolean) {
    if (cover === v) return;
    cover = v;
    coverSubs.forEach((f) => f());
  },
  subscribe(f: () => void) {
    coverSubs.add(f);
    return () => {
      coverSubs.delete(f);
    };
  },
};
export function useHeroCovering() {
  return useSyncExternalStore(heroCover.subscribe, heroCover.get, () => false);
}
