"use client";

import DealGrid from "@/components/dark/DealGrid";
import { FaLaptopCode, FaMobileAlt, FaCloud, FaCogs, FaDatabase, FaChartLine } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const TYPES = [
  { icon: FaLaptopCode, key: "webApps" },
  { icon: FaMobileAlt, key: "mobileApps" },
  { icon: FaCloud, key: "cloudSolutions" },
  { icon: FaCogs, key: "automation" },
  { icon: FaDatabase, key: "apiIntegrations" },
  { icon: FaChartLine, key: "dashboards" },
];

export default function SoftwareTypes() {
  const intl = useMessages();

  return (
    <div>
      <h2 className="mb-10 md:mb-14 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "software.types.title" })}
      </h2>
      <DealGrid className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
        {TYPES.map(({ icon: Icon, key }) => (
          <div
            key={key}
            className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur md:p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/[0.07]"
          >
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-500/0 blur-2xl transition-colors duration-300 group-hover:bg-orange-500/25"
            />
            <div className="relative">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-lg md:mb-4 md:h-12 md:w-12 md:text-xl text-white shadow-lg shadow-orange-600/25">
                <Icon />
              </div>
              <h3 className="mb-1.5 text-[15px] font-bold leading-tight text-white md:mb-2 md:text-lg">
                {intl.formatMessage({ id: `software.types.${key}.title` })}
              </h3>
              <p className="mb-3 text-xs leading-snug text-gray-400 md:text-sm md:leading-relaxed">
                {intl.formatMessage({ id: `software.types.${key}.description` })}
              </p>
              <p className="text-[11px] leading-snug text-orange-300/80 md:text-xs">
                {intl.formatMessage({ id: `software.types.${key}.examples` })}
              </p>
            </div>
          </div>
        ))}
      </DealGrid>
    </div>
  );
}
