import { IncidentDetails } from './IncidentDetails';

export const instant = false;

export default async function IncidentPage({ params }: {
  params: Promise<{ id: string; checkId: string; incidentId: string }>;
}) {
  const { id, checkId, incidentId } = await params;
  return <IncidentDetails monitorId={id} checkId={checkId} incidentId={incidentId} />;
}
