import React, { useEffect, useMemo, useRef, useState } from 'react';

const HeavyGrid = React.memo(({ items }: { items: number[] }) => {
	return <div className="small text-secondary">Grid items: {items.join(', ') || '—'}</div>;
});

export function ResidualBailoutView({ rawItems }: { rawItems: number[] }) {
	const [filter, setFilter] = useState('');
	// Побічний стан батька: HeavyGrid від нього не залежить
	const [ping, setPing] = useState(0);
	const renderCountRef = useRef(0);

	// Виправлено (запис «Після»): ref змінюється в ефекті, а не під час рендеру -> bailout компілятора знято
	useEffect(() => {
		renderCountRef.current += 1;
	});

	// Виправлено: сортуємо копію, вхідний масив не мутується.
	// v2 (за SPG, memo_breach у режимі off): масив перераховується лише при зміні rawItems або filter
	const derivedItems = useMemo(
		() => [...rawItems].sort((a, b) => a - b).filter((n) => String(n).includes(filter)),
		[rawItems, filter],
	);

	return (
		<div className="d-flex flex-column gap-2">
			<input className="form-control" placeholder="Filter" value={filter} onChange={(e) => setFilter(e.target.value)} />
			<div className="d-flex gap-2 align-items-center">
				<button className="btn btn-outline-primary btn-sm" onClick={() => setPing((p) => p + 1)}>Ping</button>
				<span className="small">ping: {ping}</span>
			</div>
			<HeavyGrid items={derivedItems} />
		</div>
	);
}
