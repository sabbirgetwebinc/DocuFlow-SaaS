import { LucideIcon } from 'lucide-react';

export enum ToolCategory {
  ORGANIZE = 'Organize PDF',
  CONVERT_TO_PDF = 'Convert to PDF',
  CONVERT_FROM_PDF = 'Convert from PDF',
  OPTIMIZE = 'Optimize',
  SECURITY = 'Security'
}

export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  category: ToolCategory;
  path: string;
  isNew?: boolean;
  isPopular?: boolean;
}

export enum FileStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: FileStatus;
  progress: number;
}

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}
