import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const WorkspaceContext = createContext<{ role: string; reset: () => void }>({
	role: 'guest',
	reset: () => {},
});

// Виправлено за SPG: підписники в React.memo не рендеряться разом із провайдером,
// а лише коли змінюється значення контексту
const Sub1 = React.memo(() => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; });
const Sub2 = React.memo(() => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; });
const Sub3 = React.memo(() => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; });
const Sub4 = React.memo(() => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; });
const Sub5 = React.memo(() => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; });

export function ContextBroadcastRoot() {
	const [count, setCount] = useState(0);

	// Виправлено за SPG (context_broadcast): значення провайдера мемоізоване
	const reset = useCallback(() => setCount(0), []);
	const value = useMemo(() => ({ role: 'admin', reset }), [reset]);

	return (
		<WorkspaceContext.Provider value={value}>
			<div className="d-flex flex-wrap align-items-center gap-2">
				<button className="btn btn-primary" onClick={() => setCount((c) => c + 1)}>Reload ({count})</button>
				<Sub1 /><Sub2 /><Sub3 /><Sub4 /><Sub5 />
			</div>
		</WorkspaceContext.Provider>
	);
}
