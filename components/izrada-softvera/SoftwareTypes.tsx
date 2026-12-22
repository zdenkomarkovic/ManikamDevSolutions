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
      <DealGrid className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {TYPES.map(({ icon: Icon, key }, i) => (
          <div
            key={key}
            className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/[0.07]"
          >
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-500/0 blur-2xl transition-colors duration-300 group-hover:bg-orange-500/25"
            />
            <div className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white shadow-lg shadow-orange-600/25">
                <Icon />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">
                {intl.formatMessage({ id: `software.types.${key}.title` })}
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-gray-400">
                {intl.formatMessage({ id: `software.types.${key}.description` })}
              </p>
              <p className="text-xs leading-relaxed text-orange-300/80">
                {intl.formatMessage({ id: `software.types.${key}.examples` })}
              </p>
            </div>
          </div>
        ))}
      </DealGrid>
    </div>
  );
}
