import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center py-40">
      <p className="meta-label">( 404 — not found )</p>
      <h1 className="display mt-6 text-5xl sm:text-7xl">
        This page <span className="accent-serif text-accent">wandered off.</span>
      </h1>
      <Link
        href="/"
        className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
      >
        ← back to home
      </Link>
    </Container>
  );
}
