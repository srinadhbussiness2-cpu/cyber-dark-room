"use client";

import { useEffect } from "react";
import { play } from "@/components/fx/sound";

/** The long laugh plays when someone lands on a page that doesn't exist (if sound is on). */
export function NotFoundLaugh() {
  useEffect(() => {
    const t = setTimeout(() => play("laugh3"), 600);
    return () => clearTimeout(t);
  }, []);
  return null;
}
