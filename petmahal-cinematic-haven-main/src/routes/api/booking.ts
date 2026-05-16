import { createFileRoute } from "@tanstack/react-router";

const handler = async ({ request }: { request: Request }) => {
  try {
    const body = await request.json().catch(() => ({}));
    console.log("[booking]", body);
    return Response.json({ ok: true, id: `bk_${Date.now()}` });
  } catch {
    return new Response("Bad request", { status: 400 });
  }
};

export const Route = createFileRoute("/api/booking")({
  server: { handlers: { POST: handler } },
});
