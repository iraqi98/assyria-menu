import { Search, X } from 'lucide-react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  clearLabel: string;
}

export function SearchBar({ value, onChange, placeholder, clearLabel }: Props) {
  return (
    <div role="search" className="relative">
      <Search
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 size-5 text-muted"
        aria-hidden
      />
      <input
        type="search"
        name="q"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="search"
        className="w-full min-h-12 rounded-2xl border border-black/[0.08] bg-paper ps-11 pe-12 text-base text-ink placeholder:text-muted outline-none transition-[border-color,box-shadow] focus:border-brand/50 focus:ring-4 focus:ring-brand/15 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearLabel}
          className="absolute top-1/2 -translate-y-1/2 end-1 grid place-items-center size-11 rounded-full text-muted hover:bg-black/5 active:bg-black/10"
        >
          <X className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
}
