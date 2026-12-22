"use client";

import { useEffect, useMemo } from "react";
import { reference1, reference2 } from "@/constants/index";
import { useMessages } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import ReferenceArc from "@/components/references/ReferenceArc";

export default function HomeReferences() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `home.references.${k}` });
  const all = useMemo(() => [...reference2, ...reference1], []);

  // Skok na #reference (link "Reference" u meniju)
  useEffect(() => {
    if (window.location.hash === "#reference") {
      setTimeout(() => document.getElementById("reference")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, []);

  return (
    <div id="reference" className="scroll-mt-24">
      <SectionHeading title={m("title")} subtitle={m("subtitle")} />
      <ReferenceArc items={all} visit={m("visit")} prev={m("prev")} next={m("next")} />
    </div>
  );
}
