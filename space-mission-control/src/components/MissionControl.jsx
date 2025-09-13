import { useState } from 'react';

import MissionCard from './MissionCard';
import MissionAction from './MissionAction';
import MissionFilter from './MissionFilter';

function MissionControl ({ missions }) {
	const INITIAL_FILTER = 'All';
	const [filter, setFilter] = useState(INITIAL_FILTER);
	const [missionList, setMissionList] = useState(missions);

	const updateMissionStatus = (missionId, newStatus) => {
		const updatedMissions = missionList.map(mission => {
			if (mission.id === missionId) {
				return { ...mission, status: newStatus };
			}
			return mission;
		});
		setMissionList(updatedMissions);
	};

	const filteredMissions = filter === 'All' ? missionList : missionList.filter(mission => mission.status === filter);

	return (
		<div>
			<h1>Space Mission Control 🚀</h1>
			<MissionFilter setFilter={setFilter} />
			<div className="mission-list">
				{filteredMissions.map(mission => (
					<div key={mission.id} className="mission-item">
						<MissionCard mission={mission} />
						<MissionAction missionId={mission.id} onUpdateMissionStatus={updateMissionStatus} />
					</div>
				))}
			</div>
		</div>
	);
}

export default MissionControl;