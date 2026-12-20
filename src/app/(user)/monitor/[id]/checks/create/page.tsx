
import { CreateCheck } from './CreateCheck';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export const instant = false;

export default async function CreateCheckPage({ params }: PageProps) {
  const { id } = await params;

  return <CreateCheck monitorId={id} />;
}
