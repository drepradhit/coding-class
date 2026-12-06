import { TreasureChest } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { getMessages } from "@/lib/i18n/server";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export async function Sidebar({ exerciseIds }: { exerciseIds: string[] }) {
  const m = await getMessages();
  return (
    // The column carries the sky so it runs the full page height; the content sticks.
    <div className="hidden border-r-[3px] border-ink bg-page md:block">
      <aside className="sticky top-0 flex h-dvh flex-col overflow-y-auto">
        <div className="relative flex flex-1 flex-col gap-7 px-3 pt-5 pb-6 lg:px-4">
          <PixelIcon name="cloud" size={56} className="absolute top-16 right-3 opacity-90 rail:hidden" />
          <PixelIcon name="cloud" size={40} className="absolute bottom-56 left-24 opacity-70 rail:hidden" />
          <Link href="/dashboard" aria-label={m.nav.homeLink} className="relative px-2 rail:mx-auto rail:px-0">
            <Logo withText={false} className="lg:hidden rail:inline-flex" />
            <Logo className="hidden lg:inline-flex rail:hidden" />
          </Link>

          <nav aria-label={m.nav.main} className="relative">
            <NavLinks exerciseIds={exerciseIds} />
          </nav>

          <div className="pixel relative mt-auto flex flex-col gap-3 bg-surface p-4 rail:hidden">
            <p className="flex items-center gap-2 font-pixel text-title font-bold">
              <TreasureChest weight="fill" size={22} className="text-sun-700" aria-hidden="true" />
              {m.quest.title}
            </p>
            <p className="text-small text-secondary">{m.quest.body}</p>
            <Link href="/latihan?status=belum" className={buttonClasses("accent", "sm")}>
              {m.quest.cta}
            </Link>
          </div>
        </div>
        {/* Ground: grass over dirt, the floor the whole sidebar stands on. */}
        <div aria-hidden="true" className="h-10 shrink-0 border-t-[3px] border-ink bg-dirt shadow-[inset_0_10px_0_var(--teal-400)]" />
      </aside>
    </div>
  );
}
