import type { ProjectCategory } from '../../types/portfolio';

const categories: ProjectCategory[] = [
  'Semua',
  'Data Science',
  'Web Dev',
  'Hardware',
];

interface CategoryFilterProps {
  activeCategory: ProjectCategory;
  onSelect: (category: ProjectCategory) => void;
}

export function CategoryFilter({ activeCategory, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`brutal-border brutal-press-sm cursor-pointer rounded-md px-4 py-2 text-sm font-bold ${
              isActive
                ? 'brutal-shadow-sm bg-[#ffd23f] text-[#111111]'
                : 'bg-white text-[#111111]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
