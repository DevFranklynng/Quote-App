import { useCallback, useEffect, useState } from "react";
import QuoteDisplay from "./components/QuoteDisplay";
import QuoteCollection from "./components/QuoteCollection";

const RANDOM_QUOTE_API = "https://dummyjson.com/quotes/random";

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchRandomQuote = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const response = await fetch(RANDOM_QUOTE_API);

      if (!response.ok) {
        throw new Error("Failed to fetch quote");
      }

      const data = await response.json();
      setQuote(data);
    } catch (error) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRandomQuote();
  }, [fetchRandomQuote]);

  const handleSelectQuote = (selectedQuote) => {
    setQuote(selectedQuote);
    setError(false);
  };

  return (
    <main className="min-h-screen bg-[#f5f3ee] text-stone-900">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 font-serif text-xl text-white">
            Q
          </div>

          <div>
            <h1 className="font-serif text-xl font-bold tracking-tight">
              Quotely
            </h1>

            <p className="hidden text-xs text-stone-400 sm:block">
              Words worth remembering
            </p>
          </div>
        </div>

        <div className="rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-stone-500">
          Daily inspiration
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
        <section className="mb-10 pt-8 sm:pt-12 lg:pt-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-orange-500">
            Pause. Read. Reflect.
          </p>

          <h2 className="max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            A little wisdom can change the way you see the day.
          </h2>
        </section>

        <QuoteDisplay
          quote={quote}
          loading={loading}
          error={error}
          onNewQuote={fetchRandomQuote}
          onRetry={fetchRandomQuote}
        />

        <QuoteCollection onSelectQuote={handleSelectQuote} />

        <footer className="mt-20 border-t border-stone-200 pt-6">
          <div className="flex flex-col justify-between gap-3 text-xs text-stone-400 sm:flex-row">
            <p>© 2026 Quotely. Built with React.</p>

            <p>Powered by DummyJSON</p>
          </div>
        </footer>
      </div>
    </main>
  );
}

export default App;