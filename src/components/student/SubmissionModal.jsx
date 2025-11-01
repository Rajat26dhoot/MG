import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';

const SubmissionModal = ({ isOpen, onClose, assignment, onConfirm }) => {
  const [step, setStep] = useState(1); // 1: first confirmation, 2: final confirmation

  const handleFirstConfirm = () => setStep(2);
  const handleFinalConfirm = () => {
    onConfirm();
    setStep(1);
  };
  const handleClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={step === 1 ? 'Confirm Submission' : 'Final Confirmation'}
      size="md"
    >
      <div className="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-gray-100 rounded-xl p-6 shadow-lg border border-gray-700 transition-all duration-300">
        {step === 1 ? (
          <div>
            {/* ⚠️ Warning Box */}
            <div className="bg-yellow-900/30 border-l-4 border-yellow-400 p-4 mb-6 rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-yellow-200 mb-1">
                    Before you proceed
                  </h4>
                  <p className="text-sm text-yellow-100/80">
                    Make sure you have completed and uploaded your assignment to the provided submission link.
                  </p>
                </div>
              </div>
            </div>

            {/* 🧾 Assignment Details */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-3">{assignment.title}</h4>
              <p className="text-sm text-gray-300 mb-4">{assignment.description}</p>

              {/* 🌐 Drive Link */}
              {assignment.driveLink && (
                <a
                  href={assignment.driveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 text-sm font-medium transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>View Submission Link</span>
                </a>
              )}
            </div>

            {/* ✅ Checklist */}
            <div className="bg-gray-800/60 rounded-lg p-4 mb-6 border border-gray-700">
              <h5 className="text-sm font-semibold text-gray-100 mb-3">Submission Checklist:</h5>
              <ul className="space-y-2">
                {[
                  "I have completed the assignment",
                  "I have uploaded my work to the submission link",
                  "I have verified that my submission is accessible",
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ❓ Question */}
            <p className="text-center text-gray-200 font-medium mb-6">
              Are you sure you want to mark this assignment as submitted?
            </p>

            {/* 🧭 Actions */}
            <div className="flex space-x-3">
              <Button variant="secondary" fullWidth onClick={handleClose}>
                Cancel
              </Button>
              <Button variant="primary" fullWidth onClick={handleFirstConfirm}>
                Yes, Continue
              </Button>
            </div>
          </div>
        ) : (
          <div>
            {/* 🚨 Final Warning */}
            <div className="bg-red-900/40 border-l-4 border-red-500 p-4 mb-6 rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-red-200 mb-1">
                    This action cannot be undone
                  </h4>
                  <p className="text-sm text-red-100/80">
                    Once confirmed, this assignment will be marked as submitted permanently.
                  </p>
                </div>
              </div>
            </div>

            {/* 🧾 Title */}
            <div className="text-center mb-6">
              <h4 className="text-xl font-bold text-white mb-2">{assignment.title}</h4>
              <p className="text-gray-300">Please confirm your final submission</p>
            </div>

            {/* 📦 Final Confirmation Box */}
            <div className="bg-gray-800/60 rounded-lg p-6 mb-6 text-center border border-gray-700">
              <p className="text-lg font-semibold text-gray-100">Confirm Final Submission?</p>
            </div>

            {/* 🧭 Actions */}
            <div className="flex space-x-3">
              <Button variant="secondary" fullWidth onClick={() => setStep(1)}>
                Go Back
              </Button>
              <Button variant="success" fullWidth onClick={handleFinalConfirm}>
                Confirm Submit
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default SubmissionModal;
