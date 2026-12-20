import { Button } from '@/components/ui/button/Button';
import { USER_PAGE } from '@/config/user-page.config';
import { formatReason } from '@/utils/formatReason';
import { formatTime } from '@/utils/formatTime';
import { Incident } from '@/types/incident.types';

interface IncidentCardProps {
  incident: Incident;
  monitorId: string;
  checkName?: string;
  className?: string;
}

export function IncidentCard({
  incident,
  monitorId,
  checkName = 'Проверка',
  className,
}: IncidentCardProps) {
  return (
    <div key={incident.id} className="flex shrink-0 flex-col items-start rounded-2xl bg-background px-5 py-3 shadow-[0_0_15px_0_#00000030] transition-shadow hover:shadow-[0_0_20px_0_#00000040]">
      <h3 className="font-medium">
        {checkName}
      </h3>
      <p className="text-sm">Обнаружен в {formatTime(incident.openedAt)}</p>
      {incident.closedAt && <p className="text-sm">Завершён в {formatTime(incident.closedAt)}</p>}
      <p className="text-sm">{formatReason(incident.reason)}</p>
      <Button
        variant="primary"
        className="mt-3"
        href={USER_PAGE.INCIDENT_DETAILS(monitorId, incident.checkId, incident.id)}>
        Подробнее
      </Button>
    </div>
  );
}
