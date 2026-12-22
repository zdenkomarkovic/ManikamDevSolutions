"use client";

import { useMessages } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import HomeServicesHub from "./HomeServicesHub";
import HomeServicesRing from "./HomeServicesRing";

export default function HomeServices() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `home.${k}` });

  return (
    <div>
      <SectionHeading title={m("services.title")} subtitle={m("services.subtitle")} />
      <div className="hidden lg:block">
        <HomeServicesHub />
      </div>
      <div className="lg:hidden">
        <HomeServicesRing />
      </div>
    </div>
  );
}
