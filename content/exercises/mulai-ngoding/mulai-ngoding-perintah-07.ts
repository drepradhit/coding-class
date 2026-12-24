import { ask } from "@/lib/exercise-pack";

export default ask(
  "mulai-ngoding-perintah-07",
  ["Ke mana file yang dihapus?", "Where does a deleted file go?"],
  ["Kamu menjalankan `rm catatan.txt` di terminal, lalu menyesal. Di mana file itu sekarang?", "You run `rm notes.txt` in the terminal and regret it. Where is the file now?"],
  ["Apakah `rm` memakai Tempat Sampah seperti tombol Delete di File Explorer atau Finder?", "Does `rm` use the Trash, as deleting in File Explorer or Finder does?"],
  [
    [["Terhapus langsung, tidak ada di Tempat Sampah", "It is deleted at once and is not in the Trash"], ["`rm` tidak punya tombol batal. Cek dengan `ls` dulu sebelum menghapus.", "`rm` has no undo. Check with `ls` before you delete."]],
    [["Di Tempat Sampah", "In the Trash"], ["Itu kalau kamu menghapus lewat File Explorer atau Finder.", "That happens when you delete in File Explorer or Finder."]],
    [["Pindah ke folder `~`", "It moved to the `~` folder"], ["`rm` menghapus. Yang memindahkan adalah `mv`.", "`rm` deletes. The command that moves is `mv`."]],
    [["Masih di folder yang sama, tapi tersembunyi", "In the same folder, but hidden"], ["File tersembunyi namanya diawali titik. File ini sudah tidak ada.", "Hidden files have names that start with a dot. This one is gone."]],
  ],
);
