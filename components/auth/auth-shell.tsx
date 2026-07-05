import Link from "next/link";
import { Logo } from "@/components/illustrations/logo";
import { PlayerScene, type SceneVariant } from "@/components/illustrations/player-scenes";
import { CourtLines } from "@/components/illustrations/patterns";
import { Reveal } from "@/components/motion/reveal";

/** Split-screen shell for the auth pages: form left, brand illustration right. */
export function AuthShell({
  children,
  scene,
  quote,
}: {
  children: React.ReactNode;
  scene: SceneVariant;
  quote: string;
}) {
  return (
    <div className="grid min-h-screen pt-[72px] lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-14 sm:px-8">
        <Reveal className="w-full max-w-md">{children}</Reveal>
      </div>
      <div className="hero-gradient relative hidden items-center justify-center overflow-hidden p-12 lg:flex">
        <CourtLines className="absolute inset-0" />
        <div className="relative max-w-lg">
          <Logo className="mb-10" />
          <PlayerScene variant={scene} />
          <blockquote className="mt-8 border-l-2 border-brand pl-5 text-lg leading-relaxed text-cream/75">
            {quote}
          </blockquote>
        </div>
      </div>
    </div>
  );
}

export function DemoNote() {
  return (
    <p className="mt-6 rounded-xl border border-wood/25 bg-wood/8 px-4 py-3 text-center text-xs leading-relaxed text-wood-light">
      Demo mode — no real account is created and nothing is stored.
    </p>
  );
}

export function AuthFooterLink({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <p className="mt-8 text-center text-sm text-cream/50">
      {text}{" "}
      <Link href={href} className="font-bold text-brand hover:underline">
        {cta}
      </Link>
    </p>
  );
}
