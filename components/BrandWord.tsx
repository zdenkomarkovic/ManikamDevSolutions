import Image from "next/image";
import mark from "../public/images/logo-watermark.png";

/** Znak i natpis brenda koji se vide iza sadržaja. Koristi ih i pozadina sajta i footer, da se poklope. */
export function BrandWatermark({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-0 flex select-none flex-col items-center justify-center overflow-hidden text-center ${className}`}>
      <Image src={mark} alt="" sizes="34vw" className="h-auto w-[34vw] opacity-[0.14]" />
      <span className="block bg-gradient-to-b from-orange-400/[0.16] via-orange-500/[0.08] to-transparent bg-clip-text text-[16vw] font-black uppercase leading-[0.9] tracking-tight text-transparent">
        Manikam
      </span>
    </div>
  );
}

/** Fiksiran na sredini ekrana, ispod sadržaja, na svim stranicama. */
export default function BrandWord() {
  return <BrandWatermark className="-z-10" />;
}
