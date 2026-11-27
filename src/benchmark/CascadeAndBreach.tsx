import React, { useCallback, useMemo, useState } from 'react';

interface LeafProps {
	config: { theme: string };
	onSelect: (id: number) => void;
}

// Memo-бар'єр: тепер отримує стабільні пропси
const MemoizedChart = React.memo(({ config, onSelect }: LeafProps) => {
	return <div className="small text-secondary" onClick={() => onSelect(1)}>Chart: {config.theme}</div>;
});

function Level3Panel({ config, onSelect }: LeafProps) {
	return <section className="border rounded p-2"><MemoizedChart config={config} onSelect={onSelect} /></section>;
}

// Виправлено за SPG (render_cascade): memo-межа на проміжному рівні зупиняє каскад
const Level2Layout = React.memo(({ config, onSelect }: LeafProps) => {
	return <main><Level3Panel config={config} onSelect={onSelect} /></main>;
});

export function CascadeDashboard() {
	const [tick, setTick] = useState(0);

	// Виправлено за SPG (memo_breach): об'єкт і колбек стабільні між рендерами
	const config = useMemo(() => ({ theme: 'dark' }), []);
	const onSelect = useCallback((id: number) => console.log(id), []);

	return (
		<div className="d-flex flex-column gap-3">
			<button className="btn btn-primary align-self-start" onClick={() => setTick((t) => t + 1)}>Tick: {tick}</button>
			<Level2Layout config={config} onSelect={onSelect} />
		</div>
	);
}
