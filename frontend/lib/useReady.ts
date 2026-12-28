"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
// Keep native links usable immediately. Enable scripted actions only after hydration.
export function useReady() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
