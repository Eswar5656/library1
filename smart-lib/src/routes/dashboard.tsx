import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/library/AppLayout";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — SmartLib" }] }),
  component: AppLayout,
});
