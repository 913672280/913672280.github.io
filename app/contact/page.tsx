import { Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/site-content";
import { PageIntro } from "@/components/personal/site-sections";
import { createMetadata } from "@/lib/metadata";
export const metadata = createMetadata({
  title: "联系",
  path: "/contact",
  description: "通过邮箱联系Torian，交流内容创作与 AI 工具实践。",
});
export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-[80svh]">
      <div className="mx-auto max-w-6xl px-6 pt-36 pb-20 sm:px-10 sm:pt-44">
        <PageIntro eyebrow="CONTACT" title="保持联系">
          <p>
            如果你也在做内容、探索 AI 工具，或者有想交流的想法，欢迎发邮件给我。
          </p>
        </PageIntro>
        <a
          href={`mailto:${profile.email}`}
          className="border-foreground/15 bg-background/95 focus-visible:outline-ring flex max-w-2xl flex-wrap items-center gap-5 rounded-3xl border p-7 focus-visible:outline-2 focus-visible:outline-offset-4 sm:p-10"
        >
          <Mail className="shrink-0" size={28} aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-foreground/50 mb-3 text-xs">电子邮箱</p>
            <p className="text-xl font-medium break-all sm:text-3xl">
              {profile.email}
            </p>
          </div>
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>
        <p className="text-foreground/50 mt-5 text-sm">
          点击邮箱可打开邮件应用，也可以直接复制地址。
        </p>
      </div>
    </main>
  );
}
