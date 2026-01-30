import React from "react";
import { Program } from "@/src/types";

interface ProgramHeaderProps {
  program: Program;
  isEditing: boolean;
  canEdit: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onDescriptionChange: (value: string) => void;
}

export default function ProgramHeader({
  program,
  isEditing,
  canEdit,
  onEdit,
  onSave,
  onCancel,
  onDescriptionChange,
}: ProgramHeaderProps) {
  return (
    <div className='bg-white rounded-lg shadow-md p-4 mb-3'>
      <div className='flex justify-between items-start mb-3'>
        <div className='flex-1'>
          <h1 className='text-2xl font-bold text-gray-900 mb-1'>
            {program.code}
          </h1>
          <h2 className='text-base text-gray-700 mb-2'>{program.name}</h2>
        </div>
        {canEdit && !isEditing && (
          <button
            onClick={onEdit}
            className='px-3 py-1.5 text-sm bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors'
          >
            Edit Program
          </button>
        )}
        {isEditing && (
          <div className='flex gap-2'>
            <button
              onClick={onSave}
              className='px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors'
            >
              Save Changes
            </button>
            <button
              onClick={onCancel}
              className='px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors'
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className='mb-2'>
        <label className='block text-xs font-semibold text-gray-700 mb-1'>
          Description
        </label>
        {isEditing ? (
          <textarea
            value={program.description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            className='w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500'
            rows={2}
          />
        ) : (
          <p className='text-sm text-gray-700'>{program.description}</p>
        )}
      </div>
    </div>
  );
}

