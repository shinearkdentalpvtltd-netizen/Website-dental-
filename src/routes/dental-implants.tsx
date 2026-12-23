import { createFileRoute, redirect } from "@tanstack/react-router";

/** Old URL, kept as a permanent (301) redirect so links and rankings carry over. */
export const Route = createFileRoute("/dental-implants")({
  beforeLoad: () => {
    throw redirect({ to: "/dental-implants-bangalore", statusCode: 301 });
  },
});
