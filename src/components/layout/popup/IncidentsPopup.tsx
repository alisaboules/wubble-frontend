'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';
import { Incident } from '@/types/incident.types';
import { IncidentCard } from '../content/IncidentCard';
import { Popup } from '@/components/ui/popup/Popup';

type Tab = 'open' | 'closed' | 'all';

interface IncidentsPopupProps {
  monitorId: string;
  incidents: Incident[];
  checks: {
    id: string;
    name: string;
  }[];
  onClose: () => void;
}

const tabs = [
  { value: 'open', label: 'Открытые' },
  { value: 'closed', label: 'Завершённые' },
  { value: 'all', label: 'Все' },
] as const;

export function IncidentsPopup({ monitorId, incidents, checks, onClose }: IncidentsPopupProps) {
  const [activeTab, setActiveTab] = useState<Tab>('open');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const filteredIncidents = incidents.filter((incident) => {
    switch (activeTab) {
      case 'open':
        return incident.closedAt === null;
      case 'closed':
        return incident.closedAt !== null;
      case 'all':
        return true;
    }
  });

  return  (<Popup
      title="Все инциденты"
      onClose={onClose}
      className="h-125 max-w-97.5 px-7 py-8 sm:px-10 md:px-10">
      <div className="mb-6 flex shrink-0 justify-between gap-3">
          {tabs.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setActiveTab(value)}
              aria-pressed={activeTab === value}
              className={cn('border-b-2 pb-0.5 text-sm transition-colors',
                activeTab === value ? 'border-gpurple text-foreground' : 'border-transparent text-border hover:text-foreground',
              )}>
              {label}
            </button>
          ))}
        </div>

        <div className="custom-scrollbar -mx-3 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-3 py-2">
          {filteredIncidents.length === 0 ? (
            <p className="mt-4 text-center text-sm text-border">
              {activeTab === 'open' ? 'Открытых инцидентов нет' : activeTab === 'closed' ? 'Завершённых инцидентов нет' : 'Инцидентов нет'}
            </p>
          ) : (
            filteredIncidents.map((incident) => (
              <IncidentCard
                key={incident.id}
                incident={incident}
                monitorId={monitorId}
                checkName={checks.find((c) => c.id === incident.checkId)?.name}
                className="shrink-0 rounded-2xl"
              />
            ))
          )}
        </div>
    </Popup>
  );
}
