import { PageTitle } from "@/components/page-title";
import type { Metadata } from "next";
import Image from "next/image";
import { UserIcon } from "lucide-react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Markdown from "react-markdown";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am, what I do with my homelab, and how this website runs.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-static";

export default async function AboutPage() {
  const about = await readFile(
    path.join(process.cwd(), "content", "pages", "about.md"),
    "utf8"
  );

  return (
    <main>
      <PageTitle
        icon={<UserIcon />}
        subtitle="A little about me, my homelab, and this website."
      >
        About
      </PageTitle>

      <Image
        src="/images/about/marcel-at-homelab.jpg"
        alt="Me next to my homelab: two white racks under the stairs"
        width={1200}
        height={1200}
        sizes="(min-width: 768px) 320px, (min-width: 640px) 256px, 100vw"
        preload
        className="mb-6 h-auto w-full rounded-2xl border border-border object-cover sm:float-right sm:ml-8 sm:w-64 md:w-80"
      />

      <div className="prose max-w-full dark:prose-invert">
        <Markdown>{about}</Markdown>
      </div>
    </main>
  );
}
