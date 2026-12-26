import {
  PageIntro,
  ProjectGrid,
  ContactSection,
} from "@/components/personal/site-sections";
import { createMetadata } from "@/lib/metadata";
export const metadata = createMetadata({
  title: "项目",
  path: "/projects",
  description: "Torian正在开展的 AI 内容创作、个人 AI 助理与个人网站实践。",
});
export default function ProjectsPage() {
  return (
    <main id="main-content">
      <div className="mx-auto max-w-6xl px-6 pt-36 sm:px-10 sm:pt-44">
        <PageIntro eyebrow="PROJECTS & PRACTICE" title="项目与实践">
          <p>
            记录正在推进的方向。它们有的刚起步，有的持续打磨，都是我实际参与的尝试。
          </p>
        </PageIntro>
        <ProjectGrid expanded />
        <ContactSection />
      </div>
    </main>
  );
}
