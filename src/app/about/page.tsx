import { PageTitle } from "@/components/page-title";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Image from "next/image";
import { UserIcon } from "lucide-react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Markdown from "react-markdown";

export const metadata: Metadata = {
  title: "About",
  description: "Who I am, what I do with my homelab, and how this website runs.",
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
        src={DATA.avatarUrl}
        alt={DATA.name}
        width={800}
        height={800}
        sizes="(min-width: 640px) 256px, 192px"
        preload
        className="mb-6 size-48 rounded-2xl border border-border object-cover sm:float-right sm:ml-8 sm:size-64"
      />

      <div className="prose max-w-full dark:prose-invert">
        <Markdown>{about}</Markdown>
      </div>
    </main>
  );
}
