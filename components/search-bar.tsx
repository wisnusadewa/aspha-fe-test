'use client';

import { Input } from '@/components/ui/input';
import React, { useState } from 'react';

interface SearchBarProps {
  setSearch: (value: string) => void;
  placeholder?: string;
}

const SearchBar = ({ setSearch, placeholder }: SearchBarProps) => {
  const [value, setValue] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    setSearch(e.target.value);
  };

  return (
    <div className="max-w-3/4 w-72 flex">
      <Input value={value} onChange={handleChange} placeholder={placeholder} />
    </div>
  );
};

export default SearchBar;
