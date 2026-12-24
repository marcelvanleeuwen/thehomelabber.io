import { DATA } from "@/data/resume";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border pt-6 text-center text-xs leading-relaxed text-muted-foreground">
      <p>© 2026 {DATA.name} · Original content and personal photos.</p>
      <p className="mt-2">
        Product images, logos, and trademarks belong to their owners. This is a
        personal website, not an official site of the companies or projects I
        write about. I run FluxNodes and am active in the Flux community.
      </p>
    </footer>
  );
}
