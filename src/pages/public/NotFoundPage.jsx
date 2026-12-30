import { Button } from '../../components/ui/Button';

export function NotFoundPage() {
  return (
    <main className="bg-hero-grid flex min-h-[70vh] items-center justify-center px-5 py-24 text-center text-white">
      <div className="max-w-lg">
        <span className="font-mono text-sm font-semibold text-[#A3F730]">404</span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em]">
          Page not found
        </h1>
        <p className="mt-3 text-[15px] text-white/70">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/" variant="primary" showArrow>
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}
