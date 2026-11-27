import React, { createContext, useContext, useState } from 'react';

const WorkspaceContext = createContext<{ role: string; reset: () => void }>({
	role: 'guest',
	reset: () => {},
});

const Sub1 = () => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; };
const Sub2 = () => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; };
const Sub3 = () => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; };
const Sub4 = () => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; };
const Sub5 = () => { const { role } = useContext(WorkspaceContext); return <span className="badge text-bg-secondary">{role}</span>; };

export function ContextBroadcastRoot() {
  	const [count, setCount] = useState(0);

  	// 5 підписників + нестабільний об'єкт value -> критичний context_broadcast
	return (
		<WorkspaceContext.Provider value={{ role: 'admin', reset: () => setCount(0) }}>
			<div className="d-flex flex-wrap align-items-center gap-2">
				<button className="btn btn-primary" onClick={() => setCount((c) => c + 1)}>Reload ({count})</button>
				<Sub1 /><Sub2 /><Sub3 /><Sub4 /><Sub5 />
			</div>
		</WorkspaceContext.Provider>
	);
	}