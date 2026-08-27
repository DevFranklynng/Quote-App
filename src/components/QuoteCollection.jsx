import { useEffect, useState } from "react";
import QuoteCard from "./QuoteCard";

const QuoteCollection = ({ onSelectQuote }) => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchQuotes = async () => {
    setLoading(true);
    setError(false);

    try {
      const response = await fetch(
        "https://dummyjson.com/quotes?limit=9"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch quotes");
      }

      const data = await response.json();
      setQuotes(data.quotes);
    } catch (error) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  return (
    <section className="mt-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
            Explore
          </p>

          <h2 className="font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            More to reflect on
          </h2>
        </div>

        <span className="hidden text-sm text-stone-400 sm:block">
          9 selected quotes
        </span>
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className="min-h-[260px] animate-pulse rounded-3xl border border-stone-200 bg-white p-6"
            >
              <div className="mb-6 h-9 w-9 rounded-full bg-stone-100" />

              <div className="space-y-3">
                <div className="h-5 w-full rounded bg-stone-100" />
                <div className="h-5 w-5/6 rounded bg-stone-100" />
                <div className="h-5 w-2/3 rounded bg-stone-100" />
              </div>

              <div className="mt-10 h-4 w-1/2 rounded bg-stone-100" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-3xl border border-red-100 bg-red-50 px-6 py-10 text-center">
          <p className="font-sans text-sm font-medium text-red-600">
            We couldn't load the quote collection.
          </p>

          <button
            onClick={fetchQuotes}
            className="mt-4 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-100"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {quotes.map((quote) => (
            <QuoteCard
              key={quote.id}
              quote={quote}
              onSelect={onSelectQuote}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default QuoteCollection;