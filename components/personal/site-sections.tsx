import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, ArrowUpRight } from "lucide-react";
import { profile, projects } from "@/lib/site-content";

export const linkStyle =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-foreground/15 bg-background px-5 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
export function Portrait() {
  return (
    <div className="border-foreground/10 relative mx-auto w-full max-w-88 overflow-hidden rounded-[2rem] border bg-white shadow-sm">
      <Image
        src="/yang-jietian-avatar.png"
        alt="杨杰添的像素风头像"
        width={1254}
        height={1254}
        priority
        className="h-auto w-full object-cover"
        sizes="(max-width: 767px) 85vw, 352px"
      />
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-foreground/55 mb-5 text-xs tracking-[0.22em]">
        {eyebrow}
      </p>
      <h1 className="text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
        {title}
      </h1>
      <div className="text-foreground/65 mt-6 text-base leading-8 sm:text-lg">
        {children}
      </div>
    </div>
  );
}
export function ProjectGrid({ expanded = false }: { expanded?: boolean }) {
  return (
    <div className="grid min-w-0 gap-5 md:grid-cols-3">
      {projects.map((project) => (
        <article
          id={project.slug}
          key={project.slug}
          className="border-foreground/10 bg-background/95 min-w-0 scroll-mt-28 rounded-3xl border p-6 sm:p-8"
        >
          <div className="text-foreground/50 mb-10 flex items-center justify-between text-xs">
            <span>{project.index}</span>
            <span>{project.category}</span>
          </div>
          <h3 className="mb-4 text-2xl font-medium">{project.title}</h3>
          <p className="text-foreground/65 text-sm leading-7">
            {project.description}
          </p>
          {expanded ? (
            <p className="border-foreground/10 text-foreground/65 mt-5 border-t pt-5 text-sm leading-7">
              {project.detail}
            </p>
          ) : (
            <Link
              className="focus-visible:outline-ring mt-6 inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4 focus-visible:outline-2"
              href={`/projects#${project.slug}`}
            >
              查看实践
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="bg-foreground/5 text-foreground/60 rounded-full px-3 py-1.5 text-xs"
              >
                {tag}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
export function ContactSection() {
  return (
    <section className="border-foreground/10 bg-background/95 my-16 rounded-[2rem] border p-7 sm:p-12">
      <p className="text-foreground/50 mb-4 text-xs tracking-[0.2em]">
        LET’S CONNECT
      </p>
      <div className="flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-medium">聊聊想法，保持联系。</h2>
          <p className="text-foreground/60 mt-4 text-sm leading-7">
            关于内容、AI 工具，或是一个正在酝酿的想法。
          </p>
        </div>
        <Link href="/contact" className={linkStyle}>
          联系我
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="text-foreground/50 relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-8 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a
        className="focus-visible:outline-ring inline-flex min-h-11 items-center gap-2 break-all focus-visible:outline-2"
        href={`mailto:${profile.email}`}
      >
        <Mail size={14} aria-hidden="true" />
        {profile.email}
      </a>
    </footer>
  );
}
