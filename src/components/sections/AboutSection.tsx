import { BrutalContainer } from '../layout/BrutalContainer';
import type { ProfileData } from '../../types/portfolio';

interface AboutSectionProps {
  profile: ProfileData;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="tentang" className="py-10">
      <BrutalContainer>
        <div className="brutal-border brutal-shadow rounded-2xl bg-white p-7 sm:p-9">
          <p className="text-xs font-black uppercase tracking-widest text-[#ff5c35]">
            Tentang
          </p>
          <h2 className="mt-1 mb-4 text-3xl font-black tracking-tight">
            {profile.name}
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-[#111111]/85">
            {profile.bio} Di luar kelas, aku juga aktif menyusun dokumentasi praktikum,
            mengelola alur kerja berbasis Linux, serta bereksperimen dengan visualisasi
            interaktif dan antarmuka web.
          </p>
        </div>
      </BrutalContainer>
    </section>
  );
}
