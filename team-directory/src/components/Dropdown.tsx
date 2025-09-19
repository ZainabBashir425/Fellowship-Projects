import React from "react";

interface DropdownProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Dropdown: React.FC<DropdownProps> = ({ value, onChange }) => (
  <select
    value={value}
    onChange={onChange}
    className="px-4 py-2 border border-blue-200 outline-blue-200 text-blue-500 rounded mb-4"
  >
    <option value="name-asc">Name A–Z</option>
    <option value="name-desc">Name Z–A</option>
    <option value="role">Role</option>
  </select>
);

export default Dropdown;
