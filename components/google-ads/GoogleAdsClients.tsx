"use client";

import { useMessages } from "@/lib/MessagesContext";
import ReferencePlanet from "@/components/home/ReferencePlanet";

export default function GoogleAdsClients({ logos }: { logos: string[] }) {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `googleAds.references.${k}` });
  return (
    <ReferencePlanet
      id="klijenti"
      logos
      items={logos.map((image) => ({
        title: image.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "",
        image,
        dark: /-dark\./i.test(image),
      }))}
      text={{ title: m("title"), subtitle: m("subtitle"), visit: m("visit"), hint: m("hint") }}
    />
  );
}
