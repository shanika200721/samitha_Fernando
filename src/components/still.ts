"use client";

import { useSyncExternalStore } from "react";

// Animation is always on. To get a fully still site, add data-still="" to <html> in layout.tsx.
const subscribe = () => () => {};

export const useStill = () =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.hasAttribute("data-still"),
    () => false,
  );
