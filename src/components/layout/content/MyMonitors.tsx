import { Heading } from '@/components/ui/Heading';
import { Loader } from '@/components/ui/Loading';
import { USER_PAGE } from '@/config/user-page.config';
import { useMonitors } from '@/hooks/useMonitors';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export function MyMonitors() {
  const { loading, error, monitors } = useMonitors();
  return (
    <div className="w-full rounded-3xl bg-background px-12.5 py-7.5 shadow-[0_0_50px_0_#00000040] md:mb-15 mb-7 md:mt-0">
      <Heading className="md:mb-5 mb-7 text-foreground">Мои мониторы</Heading>

      <div className="flex flex-wrap gap-6 cursor-pointer items-center flex-col md:flex-row">
        {loading && <Loader />}
        {error && <p className="text-red-500">Не удалось загрузить мониторы</p>}

        {monitors.map((monitor) => (
          <Link
            key={monitor.id}
            href={`${USER_PAGE.MONITOR}/${monitor.id}`}
            className="md:h-30 md:w-50 h-30 w-55 rounded-[20px] bg-background p-4 shadow-[0_0_15px_0_#00000030] transition-shadow hover:shadow-[0_0_20px_0_#00000040]">
            <h3 className="truncate text-lg font-medium text-foreground">{monitor.name}</h3>
            <p className="mt-2.5 line-clamp-2 wrap-break-word text-foreground leading-tight">
              {monitor.description || 'Без описания'}
            </p>
          </Link>
        ))}

        {!loading && !error && <Link href={USER_PAGE.CREATE_MONITOR} className="flex h-30 md:w-50 w-55 items-center justify-center rounded-[20px] bg-background text-4xl font-light text-foreground shadow-[0_0_15px_0_#00000030] transition-shadow hover:shadow-[0_0_20px_0_#00000040]">
          <Plus className="size-13 stroke-[1.25]" />
        </Link>}
      </div>
    </div>
  );
}
