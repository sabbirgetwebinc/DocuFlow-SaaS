import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TOOLS } from '../constants';
import FileUploader from '../components/FileUploader';
import { UploadedFile, FileStatus } from '../types';
import Button from '../components/Button';
import { ArrowLeft, File as FileIcon, X, Download, RefreshCcw } from 'lucide-react';

const ToolWorkspace: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  // Remove the leading slash if it exists for matching
  const tool = TOOLS.find(t => t.path === `/${toolId}`);
  
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Reset state when tool changes
  useEffect(() => {
    setFiles([]);
    setIsProcessing(false);
    setIsCompleted(false);
  }, [toolId]);

  if (!tool) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Tool Not Found</h1>
        <Link to="/">
          <Button>Go Back Home</Button>
        </Link>
      </div>
    );
  }

  const handleFilesSelected = (newFiles: UploadedFile[]) => {
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const handleProcess = () => {
    if (files.length === 0) return;
    
    setIsProcessing(true);
    
    // Simulate API processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
    }, 2000);
  };

  const handleDownload = () => {
    if (files.length === 0) return;

    // Simulate download logic
    if (files.length === 1) {
      const file = files[0];
      const link = document.createElement('a');
      // In a real app, this URL would come from the server
      const dummyContent = `This is a processed version of ${file.name}.\n\nProcessed by DocuFlow.`;
      const blob = new Blob([dummyContent], { type: 'text/plain' });
      link.href = URL.createObjectURL(blob);
      link.download = `processed-${file.name}.txt`; // Appending .txt for demo purposes since we send text
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } else {
      // Simulate batch download (e.g. zip)
      const link = document.createElement('a');
      const dummyContent = `This is a simulated ZIP archive containing ${files.length} processed files.\n\nProcessed by DocuFlow.`;
      const blob = new Blob([dummyContent], { type: 'text/plain' });
      link.href = URL.createObjectURL(blob);
      link.download = `docuflow-processed-${Date.now()}.zip`; // Simulate zip extension
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      
      {/* Tool Header */}
      <div className="bg-white border-b border-slate-200 pb-12 pt-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 flex items-center justify-center gap-3">
             <div className="bg-brand-100 p-2 rounded-lg text-brand-600">
               <tool.icon size={32} />
             </div>
             {tool.title}
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {tool.description}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {!isCompleted ? (
          <>
            {files.length === 0 ? (
              <FileUploader 
                accept={tool.title.includes('Image') || tool.title.includes('JPG') ? "image/*" : ".pdf"}
                toolName={tool.title}
                onFilesSelected={handleFilesSelected}
              />
            ) : (
              <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-semibold text-slate-700">Selected Files ({files.length})</h3>
                    <button 
                      onClick={() => setFiles([])}
                      className="text-sm text-red-600 hover:text-red-700 font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                  <ul className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
                    {files.map(file => (
                      <li key={file.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                            <FileIcon size={20} />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 truncate max-w-xs">{file.name}</p>
                            <p className="text-xs text-slate-500">{formatSize(file.size)}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeFile(file.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        >
                          <X size={20} />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-end gap-4">
                    <label htmlFor="add-more" className="cursor-pointer">
                      <Button variant="secondary" className="pointer-events-none">Add more files</Button>
                      <input 
                        id="add-more" 
                        type="file" 
                        className="hidden" 
                        accept={tool.title.includes('Image') || tool.title.includes('JPG') ? "image/*" : ".pdf"}
                        multiple 
                        onChange={(e) => {
                          if (e.target.files) {
                            const newFiles = Array.from(e.target.files).map((f: File) => ({
                              id: Math.random().toString(36).substring(7),
                              name: f.name,
                              size: f.size,
                              type: f.type,
                              status: FileStatus.IDLE,
                              progress: 0
                            }));
                            handleFilesSelected(newFiles);
                          }
                        }}
                      />
                    </label>
                    <Button 
                      onClick={handleProcess}
                      isLoading={isProcessing}
                      size="lg"
                      className="min-w-[200px]"
                    >
                      {tool.title}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="max-w-2xl mx-auto text-center animate-in fade-in zoom-in duration-300">
            <div className="bg-white rounded-3xl p-12 shadow-xl border border-slate-200">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Download size={40} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Your documents are ready!</h2>
              <p className="text-slate-600 mb-8">
                We've successfully processed {files.length} file{files.length > 1 ? 's' : ''}. 
                They will be deleted from our servers automatically in 2 hours.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="xl" 
                  className="shadow-xl shadow-brand-500/20" 
                  icon={<Download size={20}/>}
                  onClick={handleDownload}
                >
                  Download File{files.length > 1 ? 's' : ''}
                </Button>
                <div className="flex gap-2 justify-center">
                  <Button variant="outline" size="xl" onClick={() => { setIsCompleted(false); setFiles([]); }}>
                    <RefreshCcw size={20} className="mr-2"/> Start Over
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
               <Link to="/" className="text-slate-500 hover:text-brand-600 font-medium inline-flex items-center gap-2">
                 <ArrowLeft size={16} /> Back to all tools
               </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolWorkspace;