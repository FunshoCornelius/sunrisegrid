"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ClientScrollHandler() {
  const pathname = usePathname();
  const sectionId = pathname.replace("/", "");

  useEffect(() => {
    if (sectionId) {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [sectionId]);

  return null;
}
