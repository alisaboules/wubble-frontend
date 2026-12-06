import { Heading } from '@/components/ui/Heading';
import Circle from '@/assets/circle.svg';
import { useEvents } from '@/hooks/useEvents';
import { timeAgo } from '@/utils/timeago';
import { Dot } from 'lucide-react';
import { Loader } from '@/components/ui/Loading';

export function Events() {
  const { data, isLoading, isError } = useEvents(1, 10);
  return (
    <div className="w-full rounded-3xl bg-background md:px-12.5 px-4 pt-6 pb-4 md:py-7.5 shadow-[0_0_50px_0_#00000040] md:mb-20 md:mt-0 mb-7">
      <Heading className="mb-2 ml-2 text-foreground">События</Heading>
      <div className="flex flex-col">
        {isLoading && <Loader />}

        {isError && <p className="py-4 text-red-500">Не удалось загрузить события.</p>}

        {!isLoading && !isError && data?.items.length === 0 && (
          <p className="py-4 text-foreground">Пока событий нет.</p>
        )}

        {data?.items.map((event) => (
          <div
            key={`${event.incidentId}-${event.type}`}
            className="flex cursor-pointer flex-row justify-between items-center gap-2 border-b border-border px-2 py-2 last:border-b-0 hover:rounded-md hover:bg-border/10 md:gap-4 md:px-5">
            <div className="flex min-w-0 flex-1 gap-3 items-center">
              <Circle
                className={`h-3 w-3 shrink-0 ${
                  event.type === 'Up' ? 'text-green-500' : 'text-red-500'
                }`}
              />

              <div className="min-w-0 truncate text-foreground md:text-base">
                <span className="font-medium">{event.type === 'Up' ? 'Успешно' : 'Неуспешно'}</span>
                <Dot className="inline shrink-0" />
                {event.monitorName}
                <Dot className="inline shrink-0" />
                {event.checkName}
              </div>
            </div>
            <span className="shrink-0 text-foreground text-sm">{timeAgo(event.occurredAt)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
