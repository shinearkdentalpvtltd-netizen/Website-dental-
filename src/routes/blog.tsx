import { createFileRoute, Outlet } from "@tanstack/react-router";

/**
 * Layout route for /blog.
 *
 * Deliberately renders nothing but an <Outlet />. Previously this file held the
 * whole blog index page and had no Outlet at all, which meant /blog/$slug — its
 * child route — could never render: every article URL displayed the blog index
 * instead, and each one emitted two competing canonical tags.
 *
 * The index page now lives in blog.index.tsx. Keep this file free of head tags
 * so each child controls its own title, description and canonical.
 */
export const Route = createFileRoute("/blog")({
  component: () => <Outlet />,
});
