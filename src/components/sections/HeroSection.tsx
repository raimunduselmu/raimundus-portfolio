import { BrutalContainer } from '../layout/BrutalContainer';
import { BrutalButton } from '../ui/BrutalButton';
import { BrutalBadge } from '../ui/BrutalBadge';
import type { ProfileData } from '../../types/portfolio';

interface HeroSectionProps {
  profile: ProfileData;
  projectCount: number;
}

export function HeroSection({ profile, projectCount }: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-8">
      <BrutalContainer>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="brutal-border brutal-shadow rounded-2xl bg-white p-7 sm:p-10 lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {profile.openForWork && (
                <BrutalBadge className="bg-[#5ce1a6]">
                  Open for Internship / Collab
                </BrutalBadge>
              )}
              <BrutalBadge className="bg-[#fff8e7]">{profile.location}</BrutalBadge>
            </div>

            <h1 className="mb-4 text-4xl font-black leading-[1.05] tracking-tight text-[#111111] sm:text-6xl">
              HALO, AKU {profile.shortName.toUpperCase()}.
              <br />
              BANGUN DATA &amp; WEB.
            </h1>

            <p className="mb-7 max-w-2xl text-base leading-relaxed text-[#111111]/85 sm:text-lg">
              {profile.bio}
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#proyek">
                <BrutalButton variant="primary">Lihat Proyek [↓]</BrutalButton>
              </a>
              <a href="#kontak">
                <BrutalButton variant="secondary">Hubungi Aku</BrutalButton>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            <div className="brutal-border brutal-shadow rounded-2xl bg-[#ffd23f] p-6">
              <p className="text-xs font-black uppercase tracking-wider">
                Fokus Utama
              </p>
              <h2 className="mt-2 text-2xl font-black leading-snug">
                {profile.role}
              </h2>
              <p className="mt-3 text-sm font-medium text-[#111111]/85">
                Dari dashboard analitik &amp; eksperimen ML sampai aplikasi web dan ESP32.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="brutal-border brutal-shadow-sm rounded-xl bg-white p-4">
                <p className="font-mono text-3xl font-black">{projectCount}</p>
                <p className="text-xs font-bold text-[#111111]/75">Proyek Inti</p>
              </div>
              <div className="brutal-border brutal-shadow-sm rounded-xl bg-[#60a5fa] p-4 text-white">
                <p className="font-mono text-3xl font-black">UNS</p>
                <p className="text-xs font-bold text-white/90">Sains Data</p>
              </div>
            </div>
          </div>
        </div>
      </BrutalContainer>
    </section>
  );
}
