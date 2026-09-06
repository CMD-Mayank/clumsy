import { useState, useEffect } from "react";
import type { OMDBMedia } from "../types";

const STORAGE_KEY = "shraya_pinned_movies";

export function getSavedPins(): OMDBMedia[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Failed to load pinned items", e);
    return [];
  }
}

export function isItemPinned(imdbID: string): boolean {
  const pins = getSavedPins();
  return pins.some((p) => p.imdbID === imdbID);
}

export function togglePin(item: OMDBMedia): boolean {
  if (typeof window === "undefined") return false;
  const pins = getSavedPins();
  const exists = pins.some((p) => p.imdbID === item.imdbID);
  let updated: OMDBMedia[];
  
  if (exists) {
    updated = pins.filter((p) => p.imdbID !== item.imdbID);
  } else {
    updated = [item, ...pins];
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("shraya_pins_updated"));
  return !exists;
}

export function usePinnedPins() {
  const [pins, setPins] = useState<OMDBMedia[]>(getSavedPins);

  useEffect(() => {
    const handleUpdate = () => {
      setPins(getSavedPins());
    };
    window.addEventListener("shraya_pins_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("shraya_pins_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return pins;
}
