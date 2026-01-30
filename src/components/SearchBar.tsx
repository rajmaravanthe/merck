import React from "react";
import { SearchIcon } from "@/src/components/icons";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search programs...",
}: SearchBarProps) {
  return (
    <div className='relative flex-1'>
      <label htmlFor='program-search' className='sr-only'>
        Search programs
      </label>
      <input
        id='program-search'
        type='search'
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='w-full px-3 py-1.5 pl-8 pr-3 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors h-[30px]'
        aria-label='Search programs by name, code, or description'
      />
      <SearchIcon
        className='absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none'
        aria-hidden='true'
      />
    </div>
  );
}
