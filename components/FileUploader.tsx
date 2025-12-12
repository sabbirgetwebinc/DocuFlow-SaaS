import React, { useCallback, useState } from 'react';
import { UploadCloud, File, X, CheckCircle, AlertCircle } from 'lucide-react';
import Button from './Button';
import { UploadedFile, FileStatus } from '../types';

interface FileUploaderProps {
  accept: string;
  multiple?: boolean;
  onFilesSelected: (files: UploadedFile[]) => void;
  toolName: string;
}

const FileUploader: React.FC<FileUploaderProps> = ({ 
  accept, 
  multiple = true, 
  onFilesSelected,
  toolName 
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    
    const newFiles: UploadedFile[] = Array.from(fileList).map(file => ({
      id: Math.random().toString(36).substring(7),
      name: file.name,
      size: file.size,
      type: file.type,
      status: FileStatus.IDLE,
      progress: 0
    }));

    // Simple validation (can be expanded)
    const invalidFiles = newFiles.filter(f => !f.name.toLowerCase().endsWith('.pdf') && !f.type.includes('image'));
    // Note: In a real app, strict MIME type checking against `accept` prop would happen here.

    if (invalidFiles.length > 0 && toolName.includes('PDF')) {
       // Relaxed check for demo purposes, but normally strict
    }

    onFilesSelected(newFiles);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);
    processFiles(e.dataTransfer.files);
  }, [onFilesSelected, toolName]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
  };

  return (
    <div 
      className={`relative w-full max-w-4xl mx-auto rounded-3xl transition-all duration-300 border-4 border-dashed
        ${isDragging 
          ? 'border-brand-400 bg-brand-50 scale-[1.02]' 
          : 'border-slate-200 bg-white hover:bg-slate-50'
        } p-12 text-center shadow-xl`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center justify-center gap-6">
        <div className={`w-24 h-24 rounded-full flex items-center justify-center ${isDragging ? 'bg-brand-200 text-brand-700' : 'bg-brand-100 text-brand-600'}`}>
          <UploadCloud size={48} strokeWidth={1.5} />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-slate-800">
            {toolName}
          </h2>
          <p className="text-lg text-slate-500">
            Drag and drop your files here, or click to select
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg flex items-center gap-2">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div className="mt-4">
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="bg-brand-600 text-white px-10 py-4 rounded-xl font-bold text-xl shadow-lg hover:bg-brand-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
              Select {multiple ? 'Files' : 'File'}
            </div>
            <input 
              id="file-upload" 
              type="file" 
              className="hidden" 
              accept={accept} 
              multiple={multiple} 
              onChange={handleFileInput}
            />
          </label>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-slate-400 mt-4">
          <span className="flex items-center gap-1"><CheckCircle size={14} /> Secure</span>
          <span className="flex items-center gap-1"><CheckCircle size={14} /> Fast</span>
          <span className="flex items-center gap-1"><CheckCircle size={14} /> Free</span>
        </div>
      </div>
    </div>
  );
};

export default FileUploader;
