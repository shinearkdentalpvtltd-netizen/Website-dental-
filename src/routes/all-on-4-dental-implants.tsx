import { createFileRoute, redirect } from "@tanstack/react-router";

/** Old URL, kept as a permanent (301) redirect so links and rankings carry over. */
export const Route = createFileRoute("/all-on-4-dental-implants")({
  beforeLoad: () => {
    throw redirect({ to: "/all-on-4-implants", statusCode: 301 });
  },
});
