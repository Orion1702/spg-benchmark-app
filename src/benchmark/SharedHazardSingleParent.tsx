import { useState } from 'react';

interface ChipProps {
  label: string;
  meta: { order: number };
  onSelect: () => void;
}

// Компонент без React.memo. Викликається 3 рази, але лише з одного батька.
// Негативний контрольний приклад для shared_hazard: це не спільний компонент.
export function FilterChip({ label, meta, onSelect }: ChipProps) {
  return (
    <button className="btn btn-outline-secondary btn-sm" onClick={onSelect}>
      {label} (#{meta.order})
    </button>
  );
}

// Один батько, три JSX-виклики з нестабільними пропсами (новий об'єкт і нова функція)
export function SingleParentFilterBar() {
  const [selected, setSelected] = useState('all');

  return (
    <div className="d-flex flex-wrap gap-2 align-items-center">
      <FilterChip label="All" meta={{ order: 1 }} onSelect={() => setSelected('all')} />
      <FilterChip label="Open" meta={{ order: 2 }} onSelect={() => setSelected('open')} />
      <FilterChip label="Closed" meta={{ order: 3 }} onSelect={() => setSelected('closed')} />
      <span className="badge text-bg-light">selected: {selected}</span>
    </div>
  );
}
