import { ArrowUpRight, Leaf, Factory } from "lucide-react";
import Link from "next/link";

const companies = [
  {
    title: "D.E. Atoe Enterprises Limited",
    desc: "Premium food processing, manufacturing, and luxury real estate developments.",
    icon: Factory,
    link: "/enterprises",
    tag: "Enterprises",
    accent: "bg-secondary",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    tagStyle: "bg-secondary/10 text-secondary",
    hoverBorder: "hover:border-secondary/60",
    items: ["Garri Processing", "Real Estate", "Water Factory"],
  },
  {
    title: "D.E. Atoe Integrated Ventures Limited",
    desc: "Sustainable large-scale agriculture, palm oil production, and logistics solutions.",
    icon: Leaf,
    link: "/ventures",
    tag: "Ventures",
    accent: "bg-secondary",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
    tagStyle: "bg-secondary/10 text-secondary",
    hoverBorder: "hover:border-secondary/60",
    items: ["Palm Oil Mill", "Animal Husbandry", "ATOE Logistics"],
  },
];

export default function Subsidiaries() {
  return (
    <section
      id="subsidiaries"
      className="relative z-20 -mt-18 pb-16"
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-5">
          {companies.map((company, idx) => (
            <div
              key={idx}
              className={`
                group bg-white rounded-2xl border border-gray-100 ${company.hoverBorder}
                shadow-[0_8px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)]
                transition-all duration-400 overflow-hidden
              `}
            >
              {/* Top accent line */}
              <div className={`h-0.5 w-full ${company.accent}`} />

              <div className="p-7">
                {/* Icon + tag row */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-10 h-10 ${company.iconBg} rounded-xl flex items-center justify-center`}>
                    <company.icon size={18} className={company.iconColor} />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${company.tagStyle}`}>
                    {company.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-primary leading-snug mb-2">
                  {company.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-400 leading-relaxed mb-5">
                  {company.desc}
                </p>

                {/* Item list */}
                <ul className="space-y-1.5 mb-6">
                  {company.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                      <span className={`w-1 h-1 rounded-full flex-shrink-0 ${company.accent}`} />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={company.link}
                  className={`
                    inline-flex items-center gap-1.5 text-xs font-bold text-primary
                    hover:text-secondary transition-colors duration-200 group/link
                  `}
                >
                  View Details
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}