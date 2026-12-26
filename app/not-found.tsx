import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
export const metadata = createMetadata({ title: "页面未找到", noIndex: true });
export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[80svh] flex-col items-center justify-center gap-5 px-6 text-center"
    >
      <p className="text-foreground/50 text-sm">404</p>
      <h1 className="text-3xl">这个页面还不存在</h1>
      <Link
        className="inline-flex min-h-11 items-center underline underline-offset-4"
        href="/"
      >
        返回首页
      </Link>
    </main>
  );
}
