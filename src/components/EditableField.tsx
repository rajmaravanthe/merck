import React from "react";

interface EditableFieldProps {
  label: string;
  isEditing: boolean;
  type: "text" | "select" | "display" | "badge";
  value: string;
  onChange?: (value: string) => void;
  options?: readonly string[];
  displayComponent?: React.ReactNode;
  className?: string;
}

const EditableField = React.memo(function EditableField({
  label,
  isEditing,
  type,
  value,
  onChange,
  options = [],
  displayComponent,
  className = "",
}: EditableFieldProps) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-3 ${className}`}>
      <label className='block text-xs font-semibold text-gray-700 mb-2'>
        {label}
      </label>
      {isEditing ? (
        <>
          {type === "text" && (
            <input
              type='text'
              value={value}
              onChange={(e) => onChange?.(e.target.value)}
              className='w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500'
            />
          )}
          {type === "select" && (
            <select
              value={value}
              onChange={(e) => onChange?.(e.target.value)}
              className='w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500'
            >
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}
        </>
      ) : (
        <>
          {(type === "text" || type === "select") && (
            <p className='text-base font-semibold text-gray-900'>{value}</p>
          )}
          {(type === "display" || type === "badge") && displayComponent}
        </>
      )}
    </div>
  );
});

export default EditableField;
