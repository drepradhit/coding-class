"use client";

import { Fire, Medal, Trophy } from "@phosphor-icons/react";
import { AlertDialog } from "radix-ui";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { useProgress } from "@/lib/progress/store";
import { levelFromXp } from "@/lib/progress/xp";

const BADGES: Record<string, string> = {
  "hello-world": "Hello World: materi pertama selesai",
  "latihan-pertama": "Latihan pertama lulus",
  "streak-7": "7 hari berturut-turut",
  "lulus-mulai-ngoding": "Lulus Mulai Ngoding",
  "lulus-html": "Lulus HTML",
  "lulus-css": "Lulus CSS",
  "lulus-javascript": "Lulus JavaScript",
};

export function SettingsPanel() {
  const s = useProgress();
  const [name, setName] = useState<string | null>(null);
  const { show } = useToast();
  const stats = [
    { label: "Total XP", value: s.xp.toLocaleString("id-ID"), Icon: Trophy },
    { label: "Level", value: levelFromXp(s.xp), Icon: Medal },
    {
      label: "Streak",
      value: `${s.streak.current} hari (terbaik ${s.streak.best})`,
      Icon: Fire,
    },
  ];
  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="statistik" className="flex flex-col gap-4">
        <h2 id="statistik" className="text-h3">
          Statistik
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {stats.map(({ label, value, Icon }) => (
            <li key={label}>
              <Card tone="pastel-cream" className="flex items-center gap-3">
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
          Lencana
        </h2>
        {s.badges.length === 0 ? (
          <p className="text-small text-secondary">
            Belum ada lencana. Selesaikan satu materi untuk mendapatkan yang
            pertama.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {s.badges.map((b) => (
              <li
                key={b}
                className="flex h-10 items-center gap-2 rounded-pill bg-pastel-purple px-4 text-small font-semibold"
              >
                <Medal weight="fill" size={18} aria-hidden="true" />
                {BADGES[b] ?? b}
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
          Profil
        </h2>
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            s.setDisplayName((name ?? s.displayName).trim());
            setName(null);
            show("Nama disimpan");
          }}
        >
          <label htmlFor="nama" className="text-small font-semibold">
            Nama tampilan
          </label>
          <Input
            id="nama"
            maxLength={40}
            value={name ?? s.displayName}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Siti"
          />
          <Button type="submit" className="self-start">
            Simpan nama
          </Button>
        </form>
        <p className="text-small text-secondary">
          Progres tersimpan di browser ini saja. Login dan sinkronisasi
          menyusul.
        </p>
      </section>

      <section aria-labelledby="reset" className="flex flex-col gap-3">
        <h2 id="reset" className="text-h3">
          Reset progres
        </h2>
        <AlertDialog.Root>
          <AlertDialog.Trigger asChild>
            <Button variant="secondary" className="self-start">
              Hapus semua progres
            </Button>
          </AlertDialog.Trigger>
          <AlertDialog.Portal>
            <AlertDialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
            <AlertDialog.Content className="fixed top-1/2 left-1/2 z-50 flex w-[min(92vw,440px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-card bg-surface p-6 shadow-shell">
              <AlertDialog.Title className="text-h3">
                Hapus semua progres?
              </AlertDialog.Title>
              <AlertDialog.Description className="text-small text-secondary">
                XP, streak, lencana, materi selesai, dan hasil latihan akan
                dihapus dari browser ini. Ini tidak bisa dibatalkan.
              </AlertDialog.Description>
              <div className="flex justify-end gap-2">
                <AlertDialog.Cancel asChild>
                  <Button variant="soft">Batal</Button>
                </AlertDialog.Cancel>
                <AlertDialog.Action asChild>
                  <Button
                    onClick={() => {
                      s.reset();
                      show("Progres dihapus");
                    }}
                  >
                    Ya, hapus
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
