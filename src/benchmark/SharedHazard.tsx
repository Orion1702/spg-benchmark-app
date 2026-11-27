import React, { useState, useCallback } from 'react';

interface TagProps {
  label: string;
  meta: { priority: number };
  onClick: () => void;
}

// Виправлено за SPG (shared_hazard): спершу стабілізовано всі місця виклику (нижче),
// потім спільний компонент обгорнуто в React.memo
export const ActionTag = React.memo(function ActionTag({ label, meta, onClick }: TagProps) {
  return (
    <button className="btn btn-outline-primary btn-sm" onClick={onClick}>
      {label} (P{meta.priority})
    </button>
  );
});

// Пропси ActionTag не залежать від стану батька: клік змінює лише побічний стан
// (лічильник поруч із тегом). Сталі об'єкти meta винесено за межі компонентів.
const HEADER_META = { priority: 1 };
const SIDEBAR_META = { priority: 2 };
const PROFILE_META = { priority: 3 };
const FOOTER_META = { priority: 4 };

// Батько 1: стабільний виклик
function HeaderWidget() {
  const [active, setActive] = useState(false);
  const toggle = useCallback(() => setActive((a) => !a), []);

  return (
    <span className="d-inline-flex gap-1 align-items-center">
      <ActionTag label="Header" meta={HEADER_META} onClick={toggle} />
      <span className="small">{String(active)}</span>
    </span>
  );
}

// Батьки 2–4: місця виклику стабілізовано (стала meta + useCallback)
function SidebarWidget() {
  const [clicks, setClicks] = useState(0);
  const increment = useCallback(() => setClicks((c) => c + 1), []);

  return (
    <span className="d-inline-flex gap-1 align-items-center">
      <ActionTag label="Sidebar" meta={SIDEBAR_META} onClick={increment} />
      <span className="small">{clicks}</span>
    </span>
  );
}

function ProfileWidget() {
  const [clicks, setClicks] = useState(0);
  const increment = useCallback(() => setClicks((c) => c + 1), []);

  return (
    <span className="d-inline-flex gap-1 align-items-center">
      <ActionTag label="Profile" meta={PROFILE_META} onClick={increment} />
      <span className="small">{clicks}</span>
    </span>
  );
}

function FooterWidget() {
  const [clicks, setClicks] = useState(0);
  const increment = useCallback(() => setClicks((c) => c + 1), []);

  return (
    <span className="d-inline-flex gap-1 align-items-center">
      <ActionTag label="Footer" meta={FOOTER_META} onClick={increment} />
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
