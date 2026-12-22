"use client";

import { useMemo } from "react";
import { reference1, reference2 } from "@/constants/index";
import { useMessages } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import ReferenceArc from "@/components/references/ReferenceArc";

// Samo online prodavnice iz liste referenci
const SHOPS = [
  "dekorativneciglice.rs",
  "zenskecarapebg.rs",
  "patikezatrcanje.rs",
  "karseellsrbija.rs",
  "chogan.rs",
  "herbahouse.rs",
  "vinarijaaleks.co.rs",
];

export default function WebshopReferences() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `webshopDevelopment.references.${k}` });
  const shops = useMemo(() => {
    const all = [...reference2, ...reference1];
    return SHOPS.map((t) => all.find((r) => r.title === t)).filter((r): r is (typeof all)[number] => Boolean(r));
  }, []);

  return (
    <div>
      <SectionHeading title={m("title")} subtitle={m("subtitle")} />
      <ReferenceArc items={shops} visit={m("visit")} prev={m("prev")} next={m("next")} />
    </div>
  );
}
