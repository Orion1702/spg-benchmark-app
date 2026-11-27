import { CascadeDashboard } from './benchmark/CascadeAndBreach';
import { ContextBroadcastRoot } from './benchmark/ContextBroadcast';
import { SharedHazardContainer } from './benchmark/SharedHazard';
import { ResidualBailoutView } from './benchmark/ResidualCompilerBailout';
import { SingleParentFilterBar } from './benchmark/SharedHazardSingleParent';

export default function App() {
	return (
		<div className="container py-4">
			<h1 className="h3 mb-4">SPG benchmark app</h1>
			<div className="row g-3">
				<div className="col-lg-6">
					<section className="card h-100">
						<div className="card-header">Дефект 1. Каскад рендерів і пробиття React.memo</div>
						<div className="card-body">
							<CascadeDashboard />
						</div>
					</section>
				</div>
				<div className="col-lg-6">
					<section className="card h-100">
						<div className="card-header">Дефект 2. Широке інвалідування контексту</div>
						<div className="card-body">
							<ContextBroadcastRoot />
						</div>
					</section>
				</div>
				<div className="col-lg-6">
					<section className="card h-100">
						<div className="card-header">Дефект 3. Спільний компонент із нестабільними викликами</div>
						<div className="card-body">
							<SharedHazardContainer />
						</div>
					</section>
				</div>
				<div className="col-lg-6">
					<section className="card h-100">
						<div className="card-header">Дефект 4. Залишкова нестабільність після bailout</div>
						<div className="card-body">
							<ResidualBailoutView rawItems={[3, 1, 2]} />
						</div>
					</section>
				</div>
				<div className="col-lg-6">
					<section className="card h-100">
						<div className="card-header">Контроль. Один батько, три виклики (не дефект 3)</div>
						<div className="card-body">
							<SingleParentFilterBar />
						</div>
					</section>
				</div>
			</div>
		</div>
	);
}
