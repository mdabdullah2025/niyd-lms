// src/features/books/components/BookForm.jsx
// কাজ: Book Add/Edit করার Form

import { useState } from 'react';
import { X } from 'lucide-react';
import { Button, Input } from '../../../components/ui';

export default function BookForm({ isOpen, onClose, onSubmit, initialData = null }) {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    author: initialData?.author || '',
    isbn: initialData?.isbn || '',
    category: initialData?.category || '',
    total_copies: initialData?.total_copies || 1,
    available_copies: initialData?.available_copies || 1,
    description: initialData?.description || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'total_copies' || name === 'available_copies' 
        ? parseInt(value) || 0 
        : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? 'বই সম্পাদনা করুন' : 'নতুন বই যোগ করুন'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Title */}
          <Input
            label="বইয়ের নাম *"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="যেমন: Programming in C"
            required
          />

          {/* Author */}
          <Input
            label="লেখক *"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="যেমন: Dennis Ritchie"
            required
          />

          {/* ISBN & Category */}
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="ISBN"
              name="isbn"
              value={formData.isbn}
              onChange={handleChange}
              placeholder="978-0-123456-78-9"
            />
            <Input
              label="বিভাগ"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="যেমন: Programming"
            />
          </div>

          {/* Copies */}
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="মোট কপি *"
              name="total_copies"
              type="number"
              min="1"
              value={formData.total_copies}
              onChange={handleChange}
              required
            />
            <Input
              label="উপলব্ধ কপি *"
              name="available_copies"
              type="number"
              min="0"
              max={formData.total_copies}
              value={formData.available_copies}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              বর্ণনা
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 
                         text-sm focus:outline-none focus:ring-2 focus:ring-blue-500
                         resize-none"
              placeholder="বইটি সম্পর্কে কিছু লিখুন..."
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              className="flex-1"
            >
              বাতিল
            </Button>
            <Button
              type="submit"
              className="flex-1"
            >
              {initialData ? 'আপডেট করুন' : 'যোগ করুন'}
            </Button>
          </div>

        </form>

      </div>
    </div>
  );
}