const QuoteDisplay = ({ quote, loading, error, onNewQuote, onRetry }) => {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-500 via-red-500 to-amber-500 px-6 py-10 text-white shadow-2xl shadow-orange-200 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-yellow-300/10 blur-3xl" />

      <div className="relative z-10 flex min-h-[430px] flex-col">
        <div className="mb-8 flex items-center justify-between">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">
            Quote of the moment
          </span>

          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl backdrop-blur-sm">
            “
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center">
          {loading ? (
            <div className="space-y-5">
              <div className="h-8 w-full max-w-2xl animate-pulse rounded-lg bg-white/20" />
              <div className="h-8 w-5/6 max-w-xl animate-pulse rounded-lg bg-white/20" />
              <div className="h-8 w-2/3 max-w-lg animate-pulse rounded-lg bg-white/20" />
            </div>
          ) : error ? (
            <div>
              <p className="mb-5 max-w-lg font-sans text-lg text-white/80">
                Something went wrong while fetching your quote.
              </p>

              <button
                onClick={onRetry}
                className="rounded-full bg-white px-6 py-3 font-sans text-sm font-bold text-orange-600 transition hover:-translate-y-0.5 hover:bg-orange-50 focus:outline-none focus:ring-4 focus:ring-white/30"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              <blockquote className="max-w-4xl font-serif text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                “{quote?.quote}”
              </blockquote>

              <div className="mt-10">
                <p className="font-sans text-lg font-bold sm:text-xl">
                  {quote?.author}
                </p>

                <p className="mt-1 font-sans text-sm text-white/60">Author</p>
              </div>
            </>
          )}
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/15 pt-6">
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-white/50">
            Inspire · Reflect · Repeat
          </span>

          <button
            onClick={onNewQuote}
            disabled={loading}
            className="rounded-full bg-white px-5 py-3 font-sans text-sm font-bold text-orange-600 shadow-lg transition duration-200 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-white/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:px-6"
          >
            {loading ? "Loading..." : "New Quote"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default QuoteDisplay;
