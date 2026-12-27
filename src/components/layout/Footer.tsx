import { BrutalContainer } from './BrutalContainer';
import type { ProfileData } from '../../types/portfolio';

interface FooterProps {
  profile: ProfileData;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 pb-10">
      <BrutalContainer>
        <div className="brutal-border brutal-shadow-sm flex flex-col items-start justify-between gap-4 rounded-xl bg-white px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-sm font-bold">
            © {year} {profile.name} — Dibangun dengan Vite, React & Tailwind CSS.
          </p>
          <div className="flex items-center gap-4 text-sm font-bold">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#ff5c35]"
            >
              GitHub
            </a>
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-[#ff5c35]"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </BrutalContainer>
    </footer>
  );
}
