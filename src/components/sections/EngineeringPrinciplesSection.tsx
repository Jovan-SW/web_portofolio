'use client';

import { motion } from 'framer-motion';
import { BentoCard, caveCardVariants } from '@/components/ui/bento';
import { useLanguage } from '@/context/LanguageContext';
import CaveFireflyCanvas from '@/components/ui/CaveFireflyCanvas';
import IceMistCanvas from '@/components/ui/IceMistCanvas';

export default function EngineeringPrinciplesSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="principles"
      aria-label={lang === 'en' ? 'Engineering Principles Section' : 'Bagian Prinsip Rekayasa'}
      className="py-12 sm:py-20 md:py-28 relative bg-transparent overflow-hidden"
    >
      {/* 3D Glacial Ice Fog Mist Effect on Scroll */}
      <IceMistCanvas />
      {/* Ambient Cave Fireflies Effect */}
      <CaveFireflyCanvas />

      {/* Anchor alias */}
      <div id="engineering-principles" className="absolute -top-24 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-20px 0px -20px 0px' }}
          variants={caveCardVariants}
          custom={0.05}
          className="flex flex-col items-center text-center mb-6 sm:mb-10 md:mb-12"
        >
          <h2
            className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            style={{ fontFamily: 'var(--font-satoshi), Satoshi, sans-serif' }}
          >
            {lang === 'en' ? 'Engineering Principles' : 'Prinsip Rekayasa'}
          </h2>
        </motion.div>

        {/* Format 2x2: 2 Kotak Atas & 2 Kotak Bawah */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-6 md:gap-8 items-stretch">
          {/* Card 1: Zero-Trust & Database-Level Security */}
          <BentoCard
            eyebrow={lang === 'en' ? 'Zero-Trust · Data Security' : 'Zero-Trust · Keamanan Data'}
            title={
              lang === 'en'
                ? 'Zero-Trust Database-Level Security'
                : 'Keamanan Berlapis di Lapisan Data'
            }
            description={
              lang === 'en'
                ? 'Validation never stops at the UI. I enforce zero-trust security through tenant isolation, RBAC, strict server validation, and database-level Row-Level Security (RLS) so every data entity stays protected against unauthorized access and leaks.'
                : 'Validasi tidak pernah berhenti di UI. Saya menerapkan prinsip zero-trust lewat isolasi tenant, RBAC, validasi server ketat, dan Row-Level Security (RLS) langsung di lapisan basis data agar setiap entitas kebal terhadap akses ilegal dan kebocoran data.'
            }
            delay={0.04}
            className="h-full flex flex-col justify-between"
          />

          {/* Card 2: End-to-End Type Safety & Contracts */}
          <BentoCard
            eyebrow={lang === 'en' ? 'Contracts · Type Safety' : 'Kontrak · Type Safety'}
            title={
              lang === 'en'
                ? 'End-to-End Type Safety & Contracts'
                : 'Kepastian Tipe & Kontrak End-to-End'
            }
            description={
              lang === 'en'
                ? 'Runtime failures are eliminated at compile time through unbroken static typing from PostgreSQL schemas and validated API contracts to UI components—enabling safe refactoring, cross-team velocity, and long-term maintainability.'
                : 'Runtime error ditekan sejak waktu kompilasi lewat sinkronisasi tipe statis tanpa putus dari skema PostgreSQL, kontrak API tervalidasi, hingga komponen UI—menjamin refactoring aman, kolaborasi tim lintas skala, dan maintainability jangka panjang.'
            }
            delay={0.1}
            className="h-full flex flex-col justify-between"
          />

          {/* Card 3: Low-Latency Scalable Architecture */}
          <BentoCard
            eyebrow={lang === 'en' ? 'Scale · Low Latency' : 'Skala · Latensi Rendah'}
            title={
              lang === 'en'
                ? 'Low-Latency Scalable Architecture'
                : 'Arsitektur Latensi Rendah & Skalabel'
            }
            description={
              lang === 'en'
                ? 'Compute load is split deliberately between server and client, backed by query indexing, targeted caching, and lean bundles—delivering instant page loads, sub-second latency, and steady throughput under high concurrency.'
                : 'Beban komputasi dipilah presisi antara server dan client, dipadukan dengan optimasi indeks kueri, strategi caching, serta bundle ringan. Hasilnya: waktu muat instan, latensi rendah, dan performa stabil di bawah trafik tinggi.'
            }
            delay={0.16}
            className="h-full flex flex-col justify-between"
          />

          {/* Card 4: Transaction Integrity & System Resilience */}
          <BentoCard
            eyebrow={lang === 'en' ? 'Fault Tolerance · ACID' : 'Ketahanan · ACID'}
            title={
              lang === 'en'
                ? 'Transaction Integrity & System Resilience'
                : 'Integritas Transaksi & Ketahanan Sistem'
            }
            description={
              lang === 'en'
                ? 'Critical transactions, third-party APIs, and AI pipelines are engineered with atomic ACID writes, idempotency keys, and controlled retries—handling network faults, edge cases, and duplicate anomalies without compromising business data integrity.'
                : 'Alur transaksi kritis, integrasi API pihak ketiga, dan pipeline AI dirancang dengan transaksi atomik, idempotency key, serta retry terkontrol. Gangguan jaringan, edge case, dan anomali duplikasi tertangani tanpa merusak konsistensi data bisnis.'
            }
            delay={0.22}
            className="h-full flex flex-col justify-between"
          />
        </div>
      </div>
    </section>
  );
}

