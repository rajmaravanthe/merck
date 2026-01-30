"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useAuth } from "@/src/lib/authContext";
import { Program } from "@/src/types";
import { formatNumber } from "@/src/utils/formatters";
import {
  getPriorityBadgeVariant,
  getRiskBadgeVariant,
} from "@/src/utils/styles";
import { getProgramById } from "@/src/api/programService";
import { ProgramDetailSkeleton } from "@/src/components/Skeleton";
import EditableField from "@/src/components/EditableField";
import Badge from "@/src/components/Badge";
import Panel from "@/src/components/Panel";
import EnrollmentProgress from "@/src/components/EnrollmentProgress";

// Dynamic imports for modals to reduce initial bundle size
const ConfirmDialog = dynamic(() => import("@/src/components/ConfirmDialog"), {
  ssr: false,
});
const Toast = dynamic(() => import("@/src/components/Toast"), { ssr: false });
const StudiesModal = dynamic(() => import("@/src/components/StudiesModal"), {
  ssr: false,
});
import {
  DEVELOPMENT_PHASES,
  THERAPEUTIC_AREAS,
  RISK_LEVELS,
  PRIORITIES,
} from "@/src/types";

export default function ProgramDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = React.use(params);
  const { id } = resolvedParams;
  const { canEdit } = useAuth();

  const [program, setProgram] = useState<Program | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProgram, setEditedProgram] = useState<Program | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");
  const [showStudiesModal, setShowStudiesModal] = useState(false);

  // Fetch program data
  useEffect(() => {
    const fetchProgram = async () => {
      if (!id) return;
      setIsLoading(true);

      // getProgramById already checks localStorage, no need to check twice
      const data = await getProgramById(id);
      setProgram(data);

      setIsLoading(false);
    };

    fetchProgram();
  }, [id]);

  // Show loading skeleton
  if (isLoading) {
    return <ProgramDetailSkeleton />;
  }

  // Show not found message
  if (!program) {
    return (
      <div className='text-center py-12'>
        <h1 className='text-2xl font-bold text-gray-900 mb-4'>
          Program Not Found
        </h1>
        <Link href='/' className='text-primary-600 hover:text-primary-700'>
          Return to Portfolio
        </Link>
      </div>
    );
  }

  const currentProgram = editedProgram || program;

  const handleEdit = () => {
    setEditedProgram({ ...program });
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirmSave = () => {
    if (!editedProgram || !id) return;

    try {
      // Persist to localStorage
      localStorage.setItem(`program_${id}`, JSON.stringify(editedProgram));

      // Update the program state
      setProgram(editedProgram);
      setEditedProgram(null);
      setIsEditing(false);
      setShowConfirmDialog(false);

      // Show success toast
      setToastMessage("Changes saved successfully!");
      setToastType("success");
      setShowToast(true);
    } catch (error) {
      console.error("Error saving program:", error);
      setShowConfirmDialog(false);
      setToastMessage("Failed to save changes. Please try again.");
      setToastType("error");
      setShowToast(true);
    }
  };

  const handleCancelSave = () => {
    setShowConfirmDialog(false);
  };

  const handleCancel = () => {
    setEditedProgram(null);
    setIsEditing(false);
  };

  return (
    <>
      <div className='h-full flex flex-col overflow-hidden'>
        <nav className='mb-2 flex-shrink-0'>
          <Link
            href='/'
            className='text-primary-600 hover:text-primary-700 text-sm'
          >
            ← Back to Portfolio
          </Link>
        </nav>

        <div className='flex-1 overflow-y-auto pr-2'>
          <Panel padding='md' margin='sm'>
            <div className='flex justify-between items-start mb-3'>
              <div className='flex-1'>
                <h1 className='text-2xl font-bold text-gray-900 mb-1'>
                  {currentProgram.code}
                </h1>
                <h2 className='text-base text-gray-700 mb-2'>
                  {currentProgram.name}
                </h2>
              </div>
              {canEdit() && !isEditing && (
                <button
                  onClick={handleEdit}
                  className='px-3 py-1.5 text-sm bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors'
                >
                  Edit Program
                </button>
              )}
              {isEditing && (
                <div className='flex gap-2'>
                  <button
                    onClick={handleSaveClick}
                    className='px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors'
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={handleCancel}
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
                  value={editedProgram?.description || ""}
                  onChange={(e) =>
                    setEditedProgram((prev) =>
                      prev ? { ...prev, description: e.target.value } : null,
                    )
                  }
                  className='w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500'
                  rows={2}
                />
              ) : (
                <p className='text-sm text-gray-700'>
                  {currentProgram.description}
                </p>
              )}
            </div>
          </Panel>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-3 mb-3'>
            <EditableField
              label='Development Phase'
              isEditing={isEditing}
              type='select'
              value={
                isEditing ? editedProgram?.phase || "" : currentProgram.phase
              }
              onChange={(value) =>
                setEditedProgram((prev) =>
                  prev ? { ...prev, phase: value as any } : null,
                )
              }
              options={DEVELOPMENT_PHASES}
            />

            <EditableField
              label='Therapeutic Area'
              isEditing={isEditing}
              type='select'
              value={
                isEditing
                  ? editedProgram?.therapeuticArea || ""
                  : currentProgram.therapeuticArea
              }
              onChange={(value) =>
                setEditedProgram((prev) =>
                  prev ? { ...prev, therapeuticArea: value as any } : null,
                )
              }
              options={THERAPEUTIC_AREAS}
            />

            <EditableField
              label='Indication'
              isEditing={isEditing}
              type='text'
              value={
                isEditing
                  ? editedProgram?.indication || ""
                  : currentProgram.indication
              }
              onChange={(value) =>
                setEditedProgram((prev) =>
                  prev ? { ...prev, indication: value } : null,
                )
              }
            />

            <EditableField
              label='Mechanism of Action'
              isEditing={isEditing}
              type='text'
              value={
                isEditing
                  ? editedProgram?.mechanism || ""
                  : currentProgram.mechanism
              }
              onChange={(value) =>
                setEditedProgram((prev) =>
                  prev ? { ...prev, mechanism: value } : null,
                )
              }
            />

            <EditableField
              label='Program Lead'
              isEditing={isEditing}
              type='text'
              value={
                isEditing
                  ? editedProgram?.programLead || ""
                  : currentProgram.programLead
              }
              onChange={(value) =>
                setEditedProgram((prev) =>
                  prev ? { ...prev, programLead: value } : null,
                )
              }
            />

            <EditableField
              label='Risk Level'
              isEditing={isEditing}
              type='badge'
              value={
                isEditing
                  ? editedProgram?.riskLevel || ""
                  : currentProgram.riskLevel
              }
              onChange={(value) =>
                setEditedProgram((prev) =>
                  prev ? { ...prev, riskLevel: value as any } : null,
                )
              }
              options={RISK_LEVELS}
              displayComponent={
                <Badge
                  variant={getRiskBadgeVariant(currentProgram.riskLevel)}
                  size='lg'
                >
                  {currentProgram.riskLevel}
                </Badge>
              }
            />

            <EditableField
              label='Priority'
              isEditing={isEditing}
              type='badge'
              value={
                isEditing
                  ? editedProgram?.priority || ""
                  : currentProgram.priority
              }
              onChange={(value) =>
                setEditedProgram((prev) =>
                  prev ? { ...prev, priority: value as any } : null,
                )
              }
              options={PRIORITIES}
              displayComponent={
                <Badge
                  variant={getPriorityBadgeVariant(currentProgram.priority)}
                  size='lg'
                >
                  {currentProgram.priority}
                </Badge>
              }
            />

            <EditableField
              label='Total Studies'
              isEditing={false}
              type='display'
              value={currentProgram.studies.length.toString()}
              displayComponent={
                <div className='flex items-center justify-between'>
                  <p className='text-base font-semibold text-gray-900'>
                    {currentProgram.studies.length}
                  </p>
                  <button
                    onClick={() => setShowStudiesModal(true)}
                    className='px-3 py-1 text-xs font-medium text-primary-600 bg-primary-50 rounded-md hover:bg-primary-100 transition-colors'
                  >
                    View All
                  </button>
                </div>
              }
            />

            <EditableField
              label='Total Enrollment'
              isEditing={false}
              type='display'
              value={currentProgram.totalEnrollment.toString()}
              displayComponent={
                <p className='text-base font-semibold text-gray-900'>
                  {formatNumber(currentProgram.totalEnrollment)} patients
                </p>
              }
            />
          </div>

          <Panel padding='sm' margin='sm'>
            <EnrollmentProgress
              totalEnrollment={currentProgram.totalEnrollment}
              targetEnrollment={currentProgram.targetEnrollment}
              studies={currentProgram.studies}
            />
          </Panel>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirmDialog}
        title='Save Changes?'
        message='Are you sure you want to save these changes to the program? The changes will be persisted locally.'
        confirmText='Save Changes'
        cancelText='Cancel'
        onConfirm={handleConfirmSave}
        onCancel={handleCancelSave}
        type='success'
      />

      <Toast
        isOpen={showToast}
        message={toastMessage}
        type={toastType}
        duration={3000}
        onClose={() => setShowToast(false)}
      />

      {program && (
        <StudiesModal
          isOpen={showStudiesModal}
          studies={program.studies}
          programName={`${program.code} - ${program.name}`}
          onClose={() => setShowStudiesModal(false)}
        />
      )}
    </>
  );
}
