"use client";

import { Fire, Medal, Trophy } from "@phosphor-icons/react";
import { AlertDialog } from "radix-ui";
import { useState } from "react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp } from "@/lib/progress/xp";
import { trackMeta } from "@/lib/tracks";

export function SettingsPanel() {
  const s = useProgress();
  const [name, setName] = useState<string | null>(null);
  const { show } = useToast();
  const t = useMessages().settings;
  const locale = useLocale();
  const badge = (b: string) => t.badge[b] ?? (b.startsWith("lulus-") ? t.courseBadge(trackMeta(b.slice(6), locale).title) : b);
  const stats = [
    { label: t.totalXp, value: s.xp.toLocaleString(locale === "en" ? "en-US" : "id-ID"), Icon: Trophy },
    { label: t.level, value: levelFromXp(s.xp), Icon: Medal },
    { label: t.streak, value: t.streakValue(s.streak.current, s.streak.best), Icon: Fire },
  ];
  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="statistik" className="flex flex-col gap-4">
        <h2 id="statistik" className="text-h3">
          {t.stats}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {stats.map(({ label, value, Icon }) => (
            <li key={label}>
              <Card tone="sun" className="flex items-center gap-3">
                <Icon
                  weight="fill"
                  size={28}
                  color="var(--warning)"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-small text-secondary">
                    {label}
                  </span>
                  <span className="text-title">{value}</span>
                </span>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="lencana" className="flex flex-col gap-4">
        <h2 id="lencana" className="text-h3">
          {t.badges}
        </h2>
        {s.badges.length === 0 ? (
          <p className="text-small text-secondary">
            {t.noBadges}
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {s.badges.map((b) => (
              <li
                key={b}
                className="flex h-10 items-center gap-2 rounded-pill bg-teal-50 px-4 text-small font-semibold"
              >
                <Medal weight="fill" size={18} aria-hidden="true" />
                {badge(b)}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section
        aria-labelledby="profil"
        className="flex max-w-md flex-col gap-3"
      >
        <h2 id="profil" className="text-h3">
          {t.profile}
        </h2>
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            s.setDisplayName((name ?? s.displayName).trim());
            setName(null);
            show(t.nameSaved);
          }}
        >
          <label htmlFor="nama" className="text-small font-semibold">
            {t.displayName}
          </label>
          <Input
            id="nama"
            maxLength={40}
            value={name ?? s.displayName}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
          />
          <Button type="submit" className="self-start">
            {t.saveName}
          </Button>
        </form>
        <p className="text-small text-secondary">
          {t.localOnly}
        </p>
      </section>

      <section aria-labelledby="reset" className="flex flex-col gap-3">
        <h2 id="reset" className="text-h3">
          {t.reset}
        </h2>
        <AlertDialog.Root>
          <AlertDialog.Trigger asChild>
            <Button variant="secondary" className="self-start">
              {t.resetButton}
            </Button>
          </AlertDialog.Trigger>
          <AlertDialog.Portal>
            <AlertDialog.Overlay className="fixed inset-0 z-50 bg-navy/40" />
            <AlertDialog.Content className="fixed top-1/2 left-1/2 z-50 flex w-[min(92vw,440px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-card bg-surface p-6 shadow-menu">
              <AlertDialog.Title className="text-h3">
                {t.resetTitle}
              </AlertDialog.Title>
              <AlertDialog.Description className="text-small text-secondary">
                {t.resetBody}
              </AlertDialog.Description>
              <div className="flex justify-end gap-2">
                <AlertDialog.Cancel asChild>
                  <Button variant="soft">{t.cancel}</Button>
                </AlertDialog.Cancel>
                <AlertDialog.Action asChild>
                  <Button
                    onClick={() => {
                      s.reset();
                      show(t.resetDone);
                    }}
                  >
                    {t.confirm}
                  </Button>
                </AlertDialog.Action>
              </div>
            </AlertDialog.Content>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      </section>
    </div>
  );
}
