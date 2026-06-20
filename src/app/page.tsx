import GstCalculator from "@/components/GstCalculator";

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 sm:py-20">
        <GstCalculator />

        <p className="max-w-md mx-auto text-center text-sm text-[var(--color-text-dim)] mt-8 leading-relaxed">
          Works both ways: add GST on top of a base amount, or pull GST out
          of a total that already includes it. CGST and SGST are split
          evenly, the way intra-state Indian invoices are taxed.
        </p>
      </main>

      <footer className="border-t border-[var(--color-border)] px-4 py-8">
        <div className="max-w-md mx-auto flex flex-col items-center gap-4 text-center">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text)] text-sm font-medium hover:border-[var(--color-accent)] hover:text-[var(--color-accent-soft)] transition-colors"
          >
            Built for Digital Heroes
          </a>

          <div className="text-sm text-[var(--color-text-dim)] leading-relaxed">
            <p>Kethavath Nithin Naik</p>
            <a
              href="mailto:Nithinkethavath0304@gmail.com"
              className="hover:text-[var(--color-accent-soft)] transition-colors"
            >
              Nithinkethavath0304@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
