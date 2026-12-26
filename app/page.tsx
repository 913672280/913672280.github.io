import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/lib/site-content";
import {
  Portrait,
  ProjectGrid,
  ContactSection,
  linkStyle,
} from "@/components/personal/site-sections";
import { createMetadata } from "@/lib/metadata";
export const metadata = createMetadata({ title: "首页", path: "/" });
export default function HomePage() {
  return (
    <main id="main-content" className="min-w-0">
      <div className="mx-auto w-full max-w-6xl px-6 pt-36 sm:px-10 sm:pt-44">
        <section className="grid min-w-0 items-center gap-12 pb-20 md:grid-cols-[1.2fr_1fr] md:pb-28">
          <div className="min-w-0">
            <p className="text-foreground/55 mb-7 text-xs tracking-[0.2em]">
              {profile.romanName} · 个人网站
            </p>
            <p className="mb-5 text-lg">你好，我是{profile.name}。</p>
            <h1 className="text-[clamp(2.3rem,5vw,4rem)] leading-[1.25] font-medium tracking-tight">
              用 AI 做内容，
              <br />
              也做自己的工具。
            </h1>
            <p className="text-foreground/65 mt-7 max-w-lg text-base leading-8 sm:text-lg">
              {profile.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className={linkStyle}>
                看看我的实践
                <ArrowRight size={16} />
              </Link>
              <Link href="/about" className={linkStyle}>
                关于我
              </Link>
            </div>
          </div>
          <Portrait />
        </section>
        <section>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-foreground/50 mb-4 text-xs tracking-[0.2em]">
                SELECTED PRACTICE
              </p>
              <h2 className="text-3xl font-medium">正在做的事</h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 text-sm"
            >
              全部项目
              <ArrowRight size={16} />
            </Link>
          </div>
          <ProjectGrid />
        </section>
        <ContactSection />
      </div>
    </main>
  );
}
