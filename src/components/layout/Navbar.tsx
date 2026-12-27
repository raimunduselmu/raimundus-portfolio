import { BrutalContainer } from './BrutalContainer';
import { BrutalButton } from '../ui/BrutalButton';
import type { ProfileData } from '../../types/portfolio';

interface NavbarProps {
  profile: ProfileData;
}

export function Navbar({ profile }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 pt-4">
      <BrutalContainer>
        <nav className="brutal-border brutal-shadow-sm flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white px-5 py-3">
          <a
            href="#top"
            className="text-lg font-black tracking-tight text-[#111111]"
          >
            {profile.shortName.toUpperCase()}.DEV
          </a>

          <ul className="flex flex-wrap items-center gap-5 text-sm font-bold">
            <li><a href="#proyek" className="hover:underline">Proyek</a></li>
            <li><a href="#stack" className="hover:underline">Tech Stack</a></li>
            <li><a href="#tentang" className="hover:underline">Tentang</a></li>
          </ul>

          <a href="#kontak">
            <BrutalButton variant="yellow" className="py-1.5 text-sm">
              Kontak →
            </BrutalButton>
          </a>
        </nav>
      </BrutalContainer>
    </header>
  );
}
