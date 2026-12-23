import { createFileRoute, redirect } from "@tanstack/react-router";

/** Old URL, kept as a permanent (301) redirect so links and rankings carry over. */
export const Route = createFileRoute("/invisalign")({
  beforeLoad: () => {
    throw redirect({ to: "/invisalign-bangalore", statusCode: 301 });
  },
});
