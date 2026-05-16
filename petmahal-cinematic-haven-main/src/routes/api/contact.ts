import { createFileRoute } from "@tanstack/react-router";

const handler = async ({ request }: { request: Request }) => {
  const body = await request.json().catch(() => ({}));
  console.log("[contact]", body);
  return Response.json({ ok: true });
};

export const Route = createFileRoute("/api/contact")({
  server: { handlers: { POST: handler } },
});
