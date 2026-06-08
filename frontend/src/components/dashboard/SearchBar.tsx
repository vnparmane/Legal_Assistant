export default function SearchBar() {
  return (
    <section>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors">search</span>
        </div>
        <input
          className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-lg text-body-lg placeholder-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
          placeholder="Quick Research: Search cases, judgments, or legal concepts..."
          type="text"
        />
        <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
          <button className="px-3 py-1.5 text-on-surface-variant hover:text-primary font-label-md text-label-md bg-surface border border-outline-variant rounded transition-colors">
            Advanced
          </button>
        </div>
      </div>
    </section>
  );
}