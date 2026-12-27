import { useState, type FormEvent } from 'react';
import { BrutalContainer } from '../layout/BrutalContainer';
import { BrutalButton } from '../ui/BrutalButton';
import type { ProfileData } from '../../types/portfolio';

interface ContactSectionProps {
  profile: ProfileData;
  onNotify: (message: string) => void;
}

export function ContactSection({ profile, onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      onNotify('Isi nama dan pesan dulu ya.');
      return;
    }

    const subject = encodeURIComponent(`Portofolio Rai — Pesan dari ${name.trim()}`);
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onNotify('Membuka aplikasi email untuk mengirim pesan.');
    setName('');
    setMessage('');
  };

  return (
    <section id="kontak" className="py-10">
      <BrutalContainer>
        <div className="brutal-border brutal-shadow rounded-2xl bg-[#5ce1a6] p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-black uppercase tracking-widest">
                Kontak
              </p>
              <h2 className="mt-1 mb-3 text-3xl font-black tracking-tight">
                Ngobrol atau Kolaborasi
              </h2>
              <p className="mb-5 text-sm font-medium leading-relaxed text-[#111111]/85">
                Punya peluang magang, riset data, atau proyek web/hardware? Kirim pesan
                singkat lewat form ini atau langsung ke email.
              </p>
              <p className="brutal-border inline-block rounded-md bg-white px-3 py-1.5 text-sm font-bold">
                {profile.email}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="brutal-border space-y-4 rounded-xl bg-white p-5 lg:col-span-7"
            >
              <div>
                <label className="mb-1 block text-xs font-black uppercase">
                  Nama
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama kamu"
                  className="brutal-border w-full rounded-md bg-[#fff8e7] px-3 py-2 text-sm font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-black uppercase">
                  Pesan
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan singkat proyek atau keperluannya..."
                  className="brutal-border w-full rounded-md bg-[#fff8e7] px-3 py-2 text-sm font-medium focus:outline-none"
                />
              </div>

              <BrutalButton type="submit" variant="primary">
                Kirim Pesan →
              </BrutalButton>
            </form>
          </div>
        </div>
      </BrutalContainer>
    </section>
  );
}
