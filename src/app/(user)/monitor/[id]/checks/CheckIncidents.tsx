import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { CheckDetailsData } from '@/types/check';
import { formatReason } from '@/utils/formatReason';
import { formatTime } from '@/utils/formatTime';

interface CheckIncidentsProps {
  checkName: string;
  incidents: CheckDetailsData['incidents'];
  onIncidentClick: (incidentId: string) => void;
}

export function CheckIncidents({ checkName, incidents, onIncidentClick }: CheckIncidentsProps) {
  return (
    <section>
      <Heading className="mb-4 px-5 text-foreground md:mb-5 md:px-0">Инциденты</Heading>
      {incidents.length === 0 && <p className="px-5 md:px-0">Открытых инцидентов нет.</p>}
      <div className="space-y-4">
        {incidents.slice(0, 3).map((incident) => (
          <div key={incident.id} className="rounded-3xl bg-background p-5 shadow-[0_0_15px_0_#00000030]">
            <p className="font-medium">{checkName}</p>
            <p>Обнаружен в {formatTime(incident.openedAt)}</p>
            <p>{formatReason(incident.reason)}</p>
            <div className="mt-3">
              <Button
                variant="primary"
                onClick={() => onIncidentClick(incident.id)}>
                Подробнее
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
