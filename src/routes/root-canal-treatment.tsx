import { createFileRoute, redirect } from "@tanstack/react-router";

/** Old URL, kept as a permanent (301) redirect so links and rankings carry over. */
export const Route = createFileRoute("/root-canal-treatment")({
  beforeLoad: () => {
    throw redirect({ to: "/root-canal", statusCode: 301 });
  },
});
