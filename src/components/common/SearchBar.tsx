import React, { useState } from 'react';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  onClear?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = '搜索骑士...',
  onSearch,
  onClear
}) => {
  const [query, setQuery] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onSearch(val);
  };

  const handleClear = () => {
    setQuery('');
    onClear?.();
    onSearch('');
  };

  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
        <span className="text-text-secondary">🔍</span>
      </div>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full pl-10 pr-10 py-2.5 bg-bg-secondary border border-border-color rounded-lg
                   text-text-primary placeholder-text-secondary text-sm
                   focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary
                   transition-all duration-200"
      />
      {query && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-3 flex items-center text-text-secondary hover:text-text-primary"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
