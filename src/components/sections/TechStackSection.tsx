import { BrutalContainer } from '../layout/BrutalContainer';
import { BrutalBadge } from '../ui/BrutalBadge';
import type { TechStackGroup } from '../../types/portfolio';

interface TechStackSectionProps {
  groups: TechStackGroup[];
}

const cardColors = ['bg-white', 'bg-[#fff8e7]', 'bg-[#ffd23f]/35'];

export function TechStackSection({ groups }: TechStackSectionProps) {
  return (
    <section id="stack" className="py-10">
      <BrutalContainer>
        <div className="mb-6">
          <p className="text-xs font-black uppercase tracking-widest text-[#ff5c35]">
            Toolkit
          </p>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Tech Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {groups.map((group, idx) => (
            <div
              key={group.group}
              className={`brutal-border brutal-shadow-sm rounded-xl p-6 ${
                cardColors[idx % cardColors.length]
              }`}
            >
              <h3 className="mb-4 text-xl font-black">{group.group}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <BrutalBadge key={item} className="bg-white">
                    {item}
                  </BrutalBadge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </BrutalContainer>
    </section>
  );
}
