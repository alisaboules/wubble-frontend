import { instance } from '@/api/axios';
import { EventResponse, Page } from '@/types/event.types';

export async function getEvents(
  page = 1,
  pageSize = 10
): Promise<Page<EventResponse>> {
  const response = await instance.get<Page<EventResponse>>('/api/incidents', {
    params: { page, pageSize },
  });

  return response.data;
}