import { profile } from "@/lib/site-content";
import {
  PageIntro,
  Portrait,
  ContactSection,
} from "@/components/personal/site-sections";
import { createMetadata } from "@/lib/metadata";
export const metadata = createMetadata({
  title: "关于我",
  path: "/about",
  description: "认识Torian，以及他的 AI 内容创作、工具实践与工作背景。",
});
export default function AboutPage() {
  return (
    <main id="main-content">
      <div className="mx-auto max-w-6xl px-6 pt-36 sm:px-10 sm:pt-44">
        <PageIntro eyebrow="ABOUT ME" title="关于我">
          <p>从真实的事情出发，边做边积累。</p>
        </PageIntro>
        <section className="grid items-start gap-12 md:grid-cols-[1.3fr_1fr]">
          <div className="border-foreground/10 bg-background/95 rounded-3xl border p-7 sm:p-10">
            <h2 className="mb-6 text-2xl font-medium">
              你好，我是 {profile.nickname}。
            </h2>
            <div className="text-foreground/70 space-y-5 text-base leading-8">
              {profile.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["AI 内容创作", "个人 AI 助理", "采购与供应链经历"].map((x) => (
                <span
                  key={x}
                  className="bg-foreground/5 rounded-full px-3 py-2 text-xs"
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
          <Portrait />
        </section>
        <ContactSection />
      </div>
    </main>
  );
}
