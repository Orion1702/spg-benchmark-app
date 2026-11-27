import React, { useState } from 'react';

interface LeafProps {
	config: { theme: string };
	onSelect: (id: number) => void;
}

// Memo-бар'єр, який буде пробитий нестабільними пропсами
const MemoizedChart = React.memo(({ config, onSelect }: LeafProps) => {
  	return <div className="small text-secondary" onClick={() => onSelect(1)}>Chart: {config.theme}</div>;
});

function Level3Panel({ config, onSelect }: LeafProps) {
  	return <section className="border rounded p-2"><MemoizedChart config={config} onSelect={onSelect} /></section>;
}

function Level2Layout({ config, onSelect }: LeafProps) {
  	return <main><Level3Panel config={config} onSelect={onSelect} /></main>;
}

export function CascadeDashboard() {
  	const [tick, setTick] = useState(0);

	// При --compiler-aware off: зловить render_cascade (4 рівні) та memo_breach (2 нестабільні пропси)
	// При --compiler-aware on: компілятор закешує { theme } і () => {}, знахідок стане 0
	return (
		<div className="d-flex flex-column gap-3">
			<button className="btn btn-primary align-self-start" onClick={() => setTick((t) => t + 1)}>Tick: {tick}</button>
			<Level2Layout
					config={{ theme: 'dark' }}
					onSelect={(id) => console.log(id)}
			/>
		</div>
	);
}