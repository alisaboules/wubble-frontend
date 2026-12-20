import { CheckDetails } from "../CheckDetails";

export const instant = false;

export default async function CheckDetailsPage({ params }: { params: Promise<{ id: string; checkId: string }> }) {
  const { id, checkId } = await params;
  return <CheckDetails monitorId={id} checkId={checkId} />;
}
