const QuoteCard = ({ quote, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(quote)}
      className="group flex min-h-[260px] w-full flex-col rounded-3xl border border-stone-200 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-orange-100"
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-50 font-serif text-xl text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white">
          “
        </span>

        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
          #{quote.id}
        </span>
      </div>

      <p className="flex-1 font-serif text-xl font-semibold leading-relaxed text-stone-800">
        {quote.quote}
      </p>

      <div className="mt-6 border-t border-stone-100 pt-4">
        <p className="font-sans text-sm font-bold text-stone-700">
          {quote.author}
        </p>

        <p className="mt-1 font-sans text-xs text-stone-400 transition-colors group-hover:text-orange-500">
          Read quote →
        </p>
      </div>
    </button>
  );
};

export default QuoteCard;