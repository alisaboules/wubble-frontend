import { Monitor } from './Monitor';

interface PageProps {
  params: Promise<{ id: string }>;
}

export const instant = false;

export default async function MonitorPage({ params }: PageProps) {
  const { id } = await params;
  
  return (
   <Monitor monitorId={id}/>
  );
}