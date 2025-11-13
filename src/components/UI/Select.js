import React from "react";
import "./Select.css";

function Select({ options, value, onChange }) {
  return (
    <select className="select" value={value} onChange={onChange}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export default Select;
