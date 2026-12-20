export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
      <div className="saree-paar max-w-xl rounded-xl bg-card p-10 shadow-sm">
        <p className="font-bangla text-sm font-semibold tracking-wide text-primary">
          সাজ ও সজ্জার ঐতিহ্যে গড়া • ৩০ বছরের বিশ্বাস
        </p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Parampara <span className="font-bangla-serif text-primary">পরম্পরা</span>
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Foundation ready for Vercel v0 design steps. See{" "}
          <code className="rounded bg-secondary px-1.5 py-0.5 text-foreground">DESIGN.md</code> and{" "}
          <code className="rounded bg-secondary px-1.5 py-0.5 text-foreground">V0_PROMPTS.md</code>.
        </p>
      </div>
    </main>
  );
}
