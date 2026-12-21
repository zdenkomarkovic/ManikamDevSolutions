/** Natpis brenda: fiksiran pri dnu ekrana, ispod sadržaja, na svim stranicama. */
export const WORD_GRADIENT =
  "bg-gradient-to-b from-orange-400/[0.16] via-orange-500/[0.08] to-transparent bg-clip-text text-transparent";

export default function BrandWord() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-[2.5vw] -z-10 select-none overflow-hidden text-center">
      <span className={`mb-[1.5vw] block text-[16vw] font-black uppercase leading-[0.9] tracking-tight ${WORD_GRADIENT}`}>
        Manikam
      </span>
    </div>
  );
}
