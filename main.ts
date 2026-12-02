import { mkdirSync, writeFileSync } from "node:fs";

// Satu baris jawaban, deterministik: tanpa tanggal, acak, atau input luar.
const ENTRY =
  "Tidak, air mata asin sampai hati ikut perih, sedangkan air hujan tawar dan cuma bikin basah.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
