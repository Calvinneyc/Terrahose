import Link from "next/link";
import { site, waDefault } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { Icon } from "./Icon";

const capabilityIcons = ["truck", "crimp", "wrench", "custom"] as const;

/**
 * Hero — 第一屏突出「上门移动软管压接 / Onsite Mobile Hose Crimping」
 * 左侧文案 + 右侧现场压接服务照片（onsite-crimping.jpg）
 */
export function Hero({ locale = "en" }: { locale?: string }) {
  const t = getDictionary(locale);

  const capabilities = t.hero.capabilities.map((label, i) => ({
    icon: capabilityIcons[i] ?? "wrench",
    label,
  }));

  return (
    <section className="relative overflow-hidden bg-white text-primary">
      {/* 顶部橙色细条装饰 */}
      <div className="h-1.5 w-full bg-accent" />

      <div className="container-x grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
        {/* 左侧文案 */}
        <div>
          <span className="tag-chip mb-5">{t.hero.tagline}</span>

          <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-wide">
            {t.hero.title1}
            <br />
            <span className="text-accent">{t.hero.title2}</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-steel-light leading-relaxed">
            {t.hero.desc}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/request-quote"
              className="flex items-center justify-center gap-2 rounded bg-accent px-7 py-3.5 font-semibold text-white hover:bg-accent-dark transition-colors"
            >
              <Icon name="quote" className="w-5 h-5" />
              {t.hero.cta1}
            </Link>
            <a
              href={waDefault}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded bg-[#25D366] px-7 py-3.5 font-semibold text-white hover:brightness-105 transition-all"
            >
              <Icon name="whatsapp" className="w-5 h-5" />
              {t.hero.cta2}
            </a>
          </div>
        </div>

        {/* 右侧主视觉：现场移动软管压接照片 */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-primary/10">
            <img
              src="/images/onsite-crimping.jpg"
              alt="Onsite mobile hose crimping service — Terra Hose"
              className="w-full h-auto object-cover"
            />
          </div>
          {/* 角标：上门服务 */}
          <div className="absolute -bottom-4 left-6 flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-white shadow-lg">
            <Icon name="truck" className="w-5 h-5" />
            <span className="font-semibold">{t.hero.capabilities[0]}</span>
          </div>
        </div>
      </div>

      {/* 底部能力条 */}
      <div className="relative border-t border-primary/10 bg-white">
        <div className="container-x grid grid-cols-2 md:grid-cols-4 divide-x divide-primary/10">
          {capabilities.map((item) => (
            <div key={item.label} className="flex items-center gap-3 px-4 py-4">
              <Icon name={item.icon as any} className="w-6 h-6 text-accent" />
              <span className="text-sm font-medium text-primary">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
