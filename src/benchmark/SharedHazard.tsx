import React, { useState, useCallback } from 'react';

interface TagProps {
  label: string;
  meta: { priority: number };
  onClick: () => void;
}

// Спільний компонент без React.memo, викликається з 4 різних батьків (CR = 0.75)
export function ActionTag({ label, meta, onClick }: TagProps) {
  return (
    <button className="btn btn-outline-primary btn-sm" onClick={onClick}>
      {label} (P{meta.priority})
    </button>
  );
}

// Пропси ActionTag не залежать від стану батька: клік змінює лише побічний стан
// (лічильник поруч із тегом), тому кожен рендер ActionTag після кліку зайвий.

// Батько 1: стабільний виклик (useMemo + useCallback)
function HeaderWidget() {
  const [active, setActive] = useState(false);
  const stableMeta = React.useMemo(() => ({ priority: 1 }), []);
  const stableClick = useCallback(() => setActive((a) => !a), []);

  return (
    <span className="d-inline-flex gap-1 align-items-center">
      <ActionTag label="Header" meta={stableMeta} onClick={stableClick} />
      <span className="small">{String(active)}</span>
    </span>
  );
}

// Батько 2: нестабільний виклик (новий об'єкт і нова функція), клік змінює лише побічний лічильник
function SidebarWidget() {
  const [clicks, setClicks] = useState(0);

  return (
    <span className="d-inline-flex gap-1 align-items-center">
      <ActionTag label="Sidebar" meta={{ priority: 2 }} onClick={() => setClicks((c) => c + 1)} />
      <span className="small">{clicks}</span>
    </span>
  );
}

// Батько 3: нестабільний виклик (новий об'єкт і нова функція), клік змінює лише побічний лічильник
function ProfileWidget() {
  const [clicks, setClicks] = useState(0);

  return (
    <span className="d-inline-flex gap-1 align-items-center">
      <ActionTag label="Profile" meta={{ priority: 3 }} onClick={() => setClicks((c) => c + 1)} />
      <span className="small">{clicks}</span>
    </span>
  );
}

// Батько 4: нестабільний виклик (новий об'єкт і нова функція), клік змінює лише побічний лічильник
function FooterWidget() {
  const [clicks, setClicks] = useState(0);

  return (
    <span className="d-inline-flex gap-1 align-items-center">
      <ActionTag label="Footer" meta={{ priority: 4 }} onClick={() => setClicks((c) => c + 1)} />
      <span className="small">{clicks}</span>
    </span>
  );
}

export function SharedHazardContainer() {
  return (
    <div className="d-flex flex-wrap gap-2">
      <HeaderWidget />
      <SidebarWidget />
      <ProfileWidget />
      <FooterWidget />
    </div>
  );
}