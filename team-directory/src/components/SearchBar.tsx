import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => (
  <input
    type="text"
    value={value}
    onChange={onChange}
    placeholder="Search by name or role"
    className="w-full px-4 py-2 border border-blue-200 rounded mb-4 outline-blue-200 text-blue-500 placeholder:text-blue-300"
  />
);

export default SearchBar;
