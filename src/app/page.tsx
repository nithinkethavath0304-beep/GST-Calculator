import GstCalculator from "@/components/GstCalculator";

export default function Home() {
  return (
    <div className="bg-grain flex flex-col min-h-full">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 sm:py-20">
        <GstCalculator />

        <p className="max-w-md mx-auto text-center text-[13px] font-mono text-[var(--color-paper)]/60 mt-8 leading-relaxed">
          Works both ways: add GST on top of a base amount, or pull GST out of
          a total that already includes it. CGST and SGST are split evenly,
          the way intra-state Indian invoices are taxed.
        </p>
      </main>

      <footer className="border-t border-[var(--color-paper)]/10 px-4 py-8">
        <div className="max-w-md mx-auto flex flex-col items-center gap-4 text-center">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2.5 rounded-sm border border-[var(--color-paper)]/30 text-[var(--color-paper)] font-mono text-xs uppercase tracking-wider hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors"
          >
            Built for Digital Heroes
          </a>

          <div className="font-mono text-[12px] text-[var(--color-paper)]/50 leading-relaxed">
            <p>Kethavath Nithin Naik</p>
            <a
              href="mailto:Nithinkethavath0304@gmail.com"
              className="hover:text-[var(--color-gold)] transition-colors"
            >
              Nithinkethavath0304@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
