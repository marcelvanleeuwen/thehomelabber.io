import { BlogIndex, type BlogSearchParams } from "@/components/blog-index";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";

import { ChristmasHat, ChristmasTheme } from "@/components/christmas-theme";
import { CHRISTMAS_THEME_ENABLED, NEW_YEAR_THEME_ENABLED } from "@/config/seasonal";
import { NewYearTheme } from "@/components/new-year-theme";

// The blog list takes ?page= and other query parameters. Point search
// engines to the plain homepage so these are not seen as duplicates.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const BLUR_FADE_DELAY = 0.04;
const SHOW_CHRISTMAS_THEME = CHRISTMAS_THEME_ENABLED && !NEW_YEAR_THEME_ENABLED;

export default function Page({
  searchParams,
}: {
  searchParams: BlogSearchParams;
}) {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      {SHOW_CHRISTMAS_THEME && <ChristmasTheme />}
      {NEW_YEAR_THEME_ENABLED && <NewYearTheme />}
      <section id="hero">
        <div className="mx-auto w-full max-w-4xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.welcome}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <div className="relative w-fit">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} className="object-cover" />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
              {SHOW_CHRISTMAS_THEME && <ChristmasHat />}
              </div>
            </BlurFade>
          </div>
        </div>
      </section>
      <BlogIndex searchParams={searchParams} />
    </main>
  );
}
