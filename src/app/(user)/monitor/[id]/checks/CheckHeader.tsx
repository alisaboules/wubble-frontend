import Capa from '@/assets/capa.svg';
import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { RESULT } from '@/constants/monitor.constants';
import { CheckDetailsData } from '@/types/check';
import { formatTime } from '@/utils/formatTime';
import { Dot } from 'lucide-react';

interface CheckDetailsHeaderProps {
  monitorName: string;
  check: CheckDetailsData['check'];
  last: CheckDetailsData['last'];
  canEdit: boolean;
  onBack: () => void;
  onOpenSettings: () => void;
}

export function CheckHeader({
  monitorName,
  check,
  last,
  canEdit,
  onBack,
  onOpenSettings,
}: CheckDetailsHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 md:px-0">
      <div className="min-w-0">
        <button
          type="button"
          onClick={onBack}
          className="mb-2 flex items-center gap-1 text-foreground/50 md:hidden">
          <Capa />
          <span aria-hidden>{monitorName}</span>
        </button>

        <div className="flex items-center gap-2 text-foreground">
          <Heading className="mb-0">{check.name}</Heading>
          <Dot />
          <Heading className="mb-0">HTTP</Heading>
        </div>

        <div className="mt-3 flex flex-col md:flex-row md:flex-wrap md:items-center md:gap-1">
          <span className="break-all md:break-normal">
            {check.method} {check.url}
          </span>
          <Dot className="hidden shrink-0 md:block" />
          <span>{check.isEnabled ? 'Включена' : 'На паузе'}</span>
        </div>

        {last ? (
          <div className="mt-2 flex flex-wrap items-center gap-x-1 font-medium md:mt-0">
            <span className="basis-full font-normal md:basis-auto">Последний результат:</span>
            <span>{formatTime(last.completedAt)}</span>
            <Dot className="shrink-0" />
            <span>{RESULT[last.outcome]}</span>
            <Dot className="shrink-0" />
            <span>{last.statusCode ?? '—'}</span>
            <Dot className="shrink-0" />
            <span>{Math.round(last.durationMs)} мс</span>
          </div>
        ) : (
          <p className="mt-2 md:mt-0">Последний результат: ещё не запускалась</p>
        )}
      </div>

      {canEdit && (
        <div className="hidden md:block">
          <Button variant="primary" onClick={onOpenSettings} type="button">
            Настройки
          </Button>
        </div>
      )}
    </div>
  );
}
