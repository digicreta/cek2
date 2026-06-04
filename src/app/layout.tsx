import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "PUBLIC SPEAKING & DIGITAL CREATIVE FOR STUDENT | AL-YASMIN DIGIPRENEUR",
  description: "Program extra class untuk mengasah soft skill, kreativitas digital, dan wirausaha muda di era revolusi 4.0. Peserta SD, SMP, dan SMA/SMK dapat membuat video vlog, desain digital, dan website portofolio pribadi.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-slate-100 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
