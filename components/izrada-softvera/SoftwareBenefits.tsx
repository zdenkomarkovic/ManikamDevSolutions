"use client";

import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const POINTS = [1, 2, 3, 4, 5];

export default function SoftwareBenefits() {
  const intl = useMessages();
  const col = (side: "custom" | "ready") => ({
    title: intl.formatMessage({ id: `software.benefits.comparison.${side}.title` }),
    points: POINTS.map((n) => intl.formatMessage({ id: `software.benefits.comparison.${side}.point${n}` })),
  });
  const custom = col("custom");
  const ready = col("ready");

  return (
    <div>
      <h2 className="mb-10 md:mb-14 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "software.benefits.title" })}
      </h2>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <div className="rounded-3xl border border-orange-500/40 bg-gradient-to-br from-[#1a1410] to-[#12151c] p-6 md:p-8">
          <h3 className="mb-5 text-xl md:text-2xl font-bold text-white">{custom.title}</h3>
          <ul className="space-y-3">
            {custom.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-200 [&_strong]:font-semibold [&_strong]:text-white">
                <FaCheckCircle className="mt-1 shrink-0 text-orange-400" />
                <span dangerouslySetInnerHTML={{ __html: p }} />
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8 backdrop-blur">
          <h3 className="mb-5 text-xl md:text-2xl font-bold text-white">{ready.title}</h3>
          <ul className="space-y-3">
            {ready.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-300 [&_strong]:font-semibold [&_strong]:text-gray-100">
                <FaTimesCircle className="mt-1 shrink-0 text-gray-500" />
                <span dangerouslySetInnerHTML={{ __html: p }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-3xl text-center text-base md:text-lg text-gray-300">
        {intl.formatMessage({ id: "software.benefits.conclusion" })}
      </p>
    </div>
  );
}
