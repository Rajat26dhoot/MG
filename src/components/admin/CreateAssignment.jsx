import React, { useState } from 'react';
import { Calendar, Link as LinkIcon, FileText, AlertCircle } from 'lucide-react';
import Modal from '../common/Modal';
import { useAssignments } from '../../hooks/useAssignments';

const CreateAssignment = ({ isOpen, onClose }) => {
  const { addAssignment } = useAssignments();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
    driveLink: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.deadline) newErrors.deadline = 'Deadline is required';
    if (!formData.driveLink.trim()) newErrors.driveLink = 'Submission link is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await addAssignment(formData);
      handleClose();
    } catch (error) {
      console.error('Error creating assignment:', error);
    }
    setIsSubmitting(false);
  };

  const handleClose = () => {
    setFormData({ title: '', description: '', deadline: '', driveLink: '' });
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create New Assignment"
      size="lg"
      className="backdrop-blur-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Info Banner */}
        

        {/* Title */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-purple-100 mb-2">
            <FileText className="w-4 h-4 text-purple-300" /> Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., React Fundamentals Project"
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-purple-300/50 focus:ring-2 focus:ring-purple-400/50 outline-none transition-all ${
              errors.title ? 'border-red-400/60' : 'hover:bg-white/10'
            }`}
          />
          {errors.title && <p className="text-sm text-red-400 mt-1">{errors.title}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-purple-100 mb-2">
            <FileText className="w-4 h-4 text-purple-300" /> Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            placeholder="Describe requirements..."
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-purple-300/50 focus:ring-2 focus:ring-purple-400/50 outline-none resize-none transition-all ${
              errors.description ? 'border-red-400/60' : 'hover:bg-white/10'
            }`}
          />
          {errors.description && <p className="text-sm text-red-400 mt-1">{errors.description}</p>}
        </div>

        {/* Deadline */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-purple-100 mb-2">
            <Calendar className="w-4 h-4 text-purple-300" /> Deadline *
          </label>
          <input
            type="datetime-local"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white focus:ring-2 focus:ring-purple-400/50 outline-none transition-all ${
              errors.deadline ? 'border-red-400/60' : 'hover:bg-white/10'
            }`}
          />
          {errors.deadline && <p className="text-sm text-red-400 mt-1">{errors.deadline}</p>}
        </div>

        {/* Submission Link */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-purple-100 mb-2">
            <LinkIcon className="w-4 h-4 text-purple-300" /> Submission Link *
          </label>
          <input
            type="url"
            name="driveLink"
            value={formData.driveLink}
            onChange={handleChange}
            placeholder="https://drive.google.com/..."
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-purple-300/50 focus:ring-2 focus:ring-purple-400/50 outline-none transition-all ${
              errors.driveLink ? 'border-red-400/60' : 'hover:bg-white/10'
            }`}
          />
          {errors.driveLink && <p className="text-sm text-red-400 mt-1">{errors.driveLink}</p>}
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={handleClose}
            className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/15 text-purple-100 border border-white/20 transition font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold shadow-lg shadow-purple-500/30 hover:scale-[1.02] transition-all disabled:opacity-60"
          >
            {isSubmitting ? 'Creating...' : 'Create Assignment'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateAssignment;
