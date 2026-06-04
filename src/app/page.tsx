"use client";

import { db } from "@/db";
import { sql } from "drizzle-orm";
import { useEffect, useState } from "react";

export const dynamic = "force-dynamic";

// Icons as inline components
const MicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12H21a1.5 1.5 0 0 1 0 3h-1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12H1.5a1.5 1.5 0 0 0 0 3H3" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.1 17.9c-.4-.4-.7-.9-.7-1.5V10.6c0-.6.3-1 .7-1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.9 17.9c.4-.4.7-.9.7-1.5V10.6c0-.6-.3-1-.7-1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-3" />
  </svg>
);

const PaletteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 8v4l2 2" />
  </svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 18h5a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 14h6" />
    <circle cx="12" cy="11" r="2" />
  </svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10V5l4-2v3l4 2 4-2v3l4 2z" />
  </svg>
);

const VideoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
    <path d="M15 10l4.5 3a1.5 1.5 0 0 1 0 3L15 18V10z" />
    <path d="M4 6h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
  </svg>
);

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5">
    <path d="M.05 14.712c.127-.318.298-.625.483-.918.185-.293.39-.57.615-.83.225-.26.468-.497.73-.71.262-.213.53-.393.81-.533.28-.14.563-.25.85-.33.287-.08.573-.14.86-.18.287-.04.57-.06.85-.06h.03c.28 0 .563.02.85.06.28.04.563.1.86.18.28.08.553.203.81.33.262.213.503.45.73.71.225.26.42.536.59.83.17.293.31.6.43.918.12.317.22.64.305.97.083.33.125.667.125 1.01 0 .343-.042.68-.125 1.01-.085.33-.183.65-.305.97-.12.317-.27.61-.43.89-.16.28-.34.53-.54.76-.2.23-.42.42-.66.59-.24.17-.49.31-.76.43-.27.12-.54.22-.82.29-.28.07-.56.13-.85.18-.29.05-.58.08-.87.1-.29.02-.58.03-.87.03-.29 0-.58-.01-8.7-.03-8.7-.02-1.7-.03-3.4-.03-3.4z" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default function HomePage() {
  const [dbStatus, setDbStatus] = useState<string>("connecting...");

  useEffect(() => {
    // Check database connection on client side
    fetch("/api/health")
      .then((res) => res.json())
      .then(() => setDbStatus("connected"))
      .catch(() => setDbStatus("disconnected"));
  }, []);

  const whatsappUrl = "https://wa.me/6289603251981?text=Halo%2C%20saya%20ingin%20mendaftar%20program%20PUBLIC%20SPEAKING%20%26%20DIGITAL%20CREATIVE%20FOR%20STUDENT";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-pink-50">
      {/* Floating decorative elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-gradient-to-br from-indigo-300 to-pink-300 opacity-20 blur-3xl"></div>
        <div className="absolute top-40 right-10 h-40 w-40 rounded-full bg-gradient-to-br from-amber-300 to-indigo-300 opacity-15 blur-2xl"></div>
        <div className="absolute bottom-20 left-1/4 h-32 w-32 rounded-full bg-gradient-to-br from-pink-300 to-amber-300 opacity-15 blur-2xl"></div>
      </div>

      {/* Header */}
      <header className="relative z-50 border-b border-slate-200/50 bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500">
                <MicIcon />
                <span className="sr-only">Logo</span>
              </div>
              <span className="font-bold text-slate-900">AL-YASMIN DIGIPRENEUR</span>
            </div>
            <nav className="hidden sm:flex items-center gap-6 text-sm">
              <a href="#objectives" className="text-slate-600 hover:text-slate-900 transition">Tujuan</a>
              <a href="#schedule" className="text-slate-600 hover:text-slate-900 transition">Jadwal</a>
              <a href="#outputs" className="text-slate-600 hover:text-slate-900 transition">Hasil</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900 transition">Daftar</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-16 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-100 to-pink-100 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-700">
              <StarIcon /> Program Extra Class Unggul
            </div>
            <h1 className="mt-6 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
              PUBLIC SPEAKING & DIGITAL CREATIVE
              <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-pink-500 to-amber-500 bg-clip-text text-transparent">
                FOR STUDENT
              </span>
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              Menumbuhkan Jiwa Entrepreneur dan Kreativitas Digital Sejak Usia Dini
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-500/30 transition-transform hover:scale-105"
              >
                Daftar Sekarang
              </a>
              <a
                href="#contact"
                className="rounded-xl border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 shadow-sm transition-transform hover:scale-105"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Program */}
      <section className="relative z-10 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Mengapa Program Ini Penting?</h2>
            <p className="mt-4 text-slate-600">
              Di era digital dan revolusi industri 4.0, peserta tidak cukup hanya memiliki kemampuan akademis, 
              namun juga dituntut untuk memiliki soft skill, kreativitas, serta kemampuan beradaptasi dengan perkembangan teknologi.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { icon: <MicIcon />, title: "Public Speaking", desc: "Latih keterampilan berbicara dan presentasi" },
              { icon: <PaletteIcon />, title: "Digital Creative", desc: "Kemampuan membuat design dan konten digital" },
              { icon: <GlobeIcon />, title: "Digital Entrepreneurship", desc: "Memahami dunia bisnis digital" },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 text-center shadow-lg">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-pink-100">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section id="objectives" className="relative z-10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Tujuan Kegiatan</h2>
            <p className="mt-4 text-slate-600">Program ini dirancang untuk mengasah berbagai keterampilan penting peserta</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <MicIcon />, title: "Latih Public Speaking", desc: "Meningkatkan keterampilan komunikasi efektif" },
              { icon: <UsersIcon />, title: "Penggunaan Teknologi", desc: "Memanfaatkan HP/Gadget secara bijak" },
              { icon: <PaletteIcon />, title: "Desain Digital", desc: "Keterampilan dasar membuat design produk" },
              { icon: <GlobeIcon />, title: "Kepercayaan Diri", desc: "Melalui presentasi dan pembuatan web" },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 shadow-lg transition-transform hover:scale-105">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 text-white">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule & Location */}
      <section id="schedule" className="relative z-10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900">Detail Kegiatan</h3>
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <CalendarIcon />
                  <div>
                    <p className="font-medium text-slate-900">Hari/Tanggal</p>
                    <p className="text-slate-600">Setiap Hari Minggu</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5 mt-0.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  <div>
                    <p className="font-medium text-slate-900">Waktu</p>
                    <p className="text-slate-600">09.00 – 12.00 WIB</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPinIcon />
                  <div>
                    <p className="font-medium text-slate-900">Tempat</p>
                    <p className="text-slate-600">AL YASMIN DIGIPRENEUR SURABAYA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outputs */}
      <section id="outputs" className="relative z-10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Hasil yang akan Anda Dapatkan</h2>
            <p className="mt-4 text-slate-600">Setiap peserta menghasilkan proyek nyata yang dapat diunggah sebagai portfolio</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { icon: <VideoIcon />, title: "Video Presentasi", desc: "Video perkenalan atau presentasi peserta" },
              { icon: <PaletteIcon />, title: "Twibbon/ID Card", desc: "Desain khusus peserta yang dapat dibagikan" },
              { icon: <GlobeIcon />, title: "Website Portofolio", desc: "Website personal yang menampilkan hasil proyek" },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 text-center shadow-lg transition-transform hover:scale-105">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-pink-100">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Bring */}
      <section className="relative z-10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Persiapan Peserta</h3>
              <ul className="space-y-3">
                {[
                  "HP/Smartphone masing-masing peserta",
                  "Tripod HP (Jika Ada)",
                  "Paket data masing-masing peserta",
                  "Charger HP masing-masing",
                  "Aplikasi CapCut dan Canva (sudah terinstall)",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckIcon />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="relative z-10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Fasilitas Peserta</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Pelatihan oleh Narasumber dan Tim pendamping",
              "Liputan dokumentasi acara",
              "E-Sertifikat bagi Peserta",
              "Grup kelompok bimbingan selama pelatihan",
            ].map((item, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 text-center shadow-lg">
                <CheckIcon />
                <p className="mt-2 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative z-10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-3xl bg-white p-8 text-center shadow-2xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Biaya Program</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-slate-900">Rp 150.000</span>
                <span className="text-slate-600">/peserta</span>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 px-10 py-4 font-semibold text-white shadow-lg shadow-indigo-500/30 transition-transform hover:scale-105"
              >
                Daftar Sekarang
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Target Participants */}
      <section className="relative z-10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Siapa yang Bisa Ikut?</h2>
            <p className="mt-4 text-slate-600">Program ini terbuka untuk semua siswa Indonesia</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { label: "SD Kelas 4-6", desc: "Umur 9-12 tahun" },
              { label: "SMP Semua Kelas", desc: "Umur 12-15 tahun" },
              { label: "SMA/SMK Semua Kelas", desc: "Umur 15-18 tahun" },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 text-center shadow-lg">
                <UsersIcon />
                <h3 className="mt-3 font-semibold text-slate-900">{item.label}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-500 to-pink-500 p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Siap Memulai Perjalananmu?</h3>
              <p className="mb-6 opacity-90">
                Hubungi kami melalui WhatsApp untuk info lebih lanjut dan pendaftaran
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-indigo-600 shadow-lg transition-transform hover:scale-105"
              >
                <WhatsAppIcon />
                Chat via WhatsApp
              </a>
              <div className="mt-4 text-sm opacity-80">
                <p>0896-0325-1981</p>
                <p>AL YASMIN DIGIPRENEUR SURABAYA</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 text-sm">
            © 2024 AL-YASMIN DIGIPRENEUR. Program PUBLIC SPEAKING & DIGITAL CREATIVE FOR STUDENT
          </p>
        </div>
      </footer>
    </div>
  );
}