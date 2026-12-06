import { getEvents } from '@/services/incidents.services';
import { useQuery } from '@tanstack/react-query';


export function useEvents(page = 1, pageSize = 10) {
  return useQuery({
    queryKey: ['events', page, pageSize],
    queryFn: () => getEvents(page, pageSize),
  });
}