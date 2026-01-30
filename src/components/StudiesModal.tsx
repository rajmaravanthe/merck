import React from "react";
import { Study } from "@/src/types";
import { XIcon } from "@/src/components/icons";
import StudyCard from "@/src/components/StudyCard";

interface StudiesModalProps {
  isOpen: boolean;
  studies: Study[];
  programName: string;
  onClose: () => void;
}

export default function StudiesModal({
  isOpen,
  studies,
  programName,
  onClose,
}: StudiesModalProps) {
  // Handle escape key to close modal
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Trap focus within modal
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4'
      role='dialog'
      aria-modal='true'
      aria-labelledby='studies-modal-title'
    >
      <div
        className='absolute inset-0 bg-black bg-opacity-50'
        onClick={onClose}
        aria-hidden='true'
      />

      <div className='relative bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] flex flex-col'>
        <div className='flex justify-between items-start p-6 border-b border-gray-200'>
          <div>
            <h2
              id='studies-modal-title'
              className='text-2xl font-bold text-gray-900'
            >
              Clinical Studies
            </h2>
            <p className='text-sm text-gray-600 mt-1'>{programName}</p>
            <p className='text-xs text-gray-500 mt-0.5'>
              {studies.length} {studies.length === 1 ? "Study" : "Studies"}
            </p>
          </div>
          <button
            onClick={onClose}
            className='text-gray-400 hover:text-gray-600 transition-colors'
            aria-label='Close modal'
          >
            <XIcon className='w-6 h-6' aria-hidden='true' />
          </button>
        </div>

        <div className='flex-1 overflow-y-auto p-6'>
          <div className='space-y-4'>
            {studies.map((study) => (
              <StudyCard key={study.id} study={study} />
            ))}
          </div>
        </div>

        <div className='flex justify-end p-6 border-t border-gray-200'>
          <button
            onClick={onClose}
            className='px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors'
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
