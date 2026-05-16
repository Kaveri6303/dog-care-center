import { createFileRoute } from "@tanstack/react-router";

const posts = [
  { id: "boarding-suite", title: "How we designed the perfect boarding suite", tag: "Boarding" },
  { id: "spa-ritual", title: "The spa ritual every breed deserves", tag: "Grooming" },
  { id: "structured-walks", title: "Why structured walks change your dog's mood", tag: "Wellness" },
];

export const Route = createFileRoute("/api/blogs")({
  server: { handlers: { GET: async () => Response.json({ posts }) } },
});
