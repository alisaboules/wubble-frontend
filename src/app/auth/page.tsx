import { Suspense } from "react";
import { Auth } from "./Auth";
import { Loader } from "@/components/ui/Loading";

export default function Page() {
  return (
  <Suspense fallback={<Loader />}>
    <Auth />
  </Suspense>);
}