import React from 'react';
import { useForm } from 'react-hook-form';
import { Send, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface NewNoticeFormData {
  title: string;
  content: string;
  category: 'General' | 'Academic' | 'Event' | 'Emergency';
  isImportant: boolean;
  expiryDate?: string;
}

interface NewNoticeFormProps {
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

export const NewNoticeForm: React.FC<NewNoticeFormProps> = ({ onSubmit, onCancel, isSubmitting }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<NewNoticeFormData>({
    defaultValues: {
      category: 'General',
      isImportant: false
    }
  });

  const onFormSubmit = (data: NewNoticeFormData) => {
    const submitData = {
      ...data,
      expiresAt: data.expiryDate ? new Date(data.expiryDate).getTime() : null
    };
    delete (submitData as any).expiryDate;
    onSubmit(submitData);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 mb-8 border border-gray-200 dark:border-gray-800 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Create New Notice</h2>
        <button onClick={onCancel} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <Input
          label="Title"
          {...register('title', { required: 'Title is required' })}
          placeholder="Enter notice title"
          error={errors.title?.message}
          className="bg-gray-50 dark:bg-gray-800"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
            <select
              {...register('category')}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            >
              <option value="General">General</option>
              <option value="Academic">Academic</option>
              <option value="Event">Event</option>
              <option value="Emergency">Emergency</option>
            </select>
          </div>

          <Input
            label="Expiry Date (Optional)"
            type="date"
            {...register('expiryDate')}
            className="bg-gray-50 dark:bg-gray-800"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Content</label>
          <textarea
            {...register('content', { required: 'Content is required' })}
            rows={4}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="Enter notice details..."
          />
          {errors.content && <span className="text-red-500 text-sm">{errors.content.message}</span>}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isImportant"
            {...register('isImportant')}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="isImportant" className="text-sm text-gray-700 dark:text-gray-300 font-medium">
            Mark as Important / Urgent
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={isSubmitting}
          >
            <Send size={18} className="mr-2" />
            Publish Notice
          </Button>
        </div>
      </form>
    </div>
  );
};
