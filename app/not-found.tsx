import Link from "next/link";

/* Renders inside RootLayout but outside page.tsx, so there is no nav here. */
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-loose px-normal sm:px-relaxed">
      <h1 className="font-heading max-w-prose text-section font-semibold">
        Nothing here. The link probably outlived the page.
      </h1>
      <Link
        href="/"
        className="text-meta font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        Home
      </Link>
    </main>
  );
}
