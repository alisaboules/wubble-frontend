import { Invite } from './Invite';

interface PageProps {
  params: Promise<{ id: string }>;
}

export const instant = false;

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <Invite key={id} monitorId={id} />;
}
