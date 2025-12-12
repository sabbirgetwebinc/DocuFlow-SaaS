import { 
  FileText, 
  Image as ImageIcon, 
  Minimize2, 
  Combine, 
  Split, 
  Shield, 
  Unlock, 
  Type, 
  FileSpreadsheet,
  FileCode,
  Crop,
  RotateCw
} from 'lucide-react';
import { Tool, ToolCategory } from './types';

export const APP_NAME = "DocuFlow";

export const TOOLS: Tool[] = [
  {
    id: 'merge-pdf',
    title: 'Merge PDF',
    description: 'Combine PDFs in the order you want with the easiest PDF merger available.',
    icon: Combine,
    category: ToolCategory.ORGANIZE,
    path: '/merge-pdf',
    isPopular: true
  },
  {
    id: 'split-pdf',
    title: 'Split PDF',
    description: 'Separate one page or a whole set for easy conversion into independent PDF files.',
    icon: Split,
    category: ToolCategory.ORGANIZE,
    path: '/split-pdf'
  },
  {
    id: 'compress-pdf',
    title: 'Compress PDF',
    description: 'Reduce file size while optimizing for maximal PDF quality.',
    icon: Minimize2,
    category: ToolCategory.OPTIMIZE,
    path: '/compress-pdf',
    isPopular: true
  },
  {
    id: 'pdf-to-word',
    title: 'PDF to Word',
    description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents.',
    icon: FileText,
    category: ToolCategory.CONVERT_FROM_PDF,
    path: '/pdf-to-word',
    isPopular: true
  },
  {
    id: 'pdf-to-excel',
    title: 'PDF to Excel',
    description: 'Pull data straight from PDFs into Excel spreadsheets in a few short seconds.',
    icon: FileSpreadsheet,
    category: ToolCategory.CONVERT_FROM_PDF,
    path: '/pdf-to-excel'
  },
  {
    id: 'word-to-pdf',
    title: 'Word to PDF',
    description: 'Make DOC and DOCX files easy to read by converting them to PDF.',
    icon: FileText,
    category: ToolCategory.CONVERT_TO_PDF,
    path: '/word-to-pdf'
  },
  {
    id: 'jpg-to-pdf',
    title: 'JPG to PDF',
    description: 'Convert JPG images to PDF in seconds. Easily adjust orientation and margins.',
    icon: ImageIcon,
    category: ToolCategory.CONVERT_TO_PDF,
    path: '/jpg-to-pdf',
    isNew: true
  },
  {
    id: 'protect-pdf',
    title: 'Protect PDF',
    description: 'Encrypt your PDF with a password to keep sensitive data confidential.',
    icon: Shield,
    category: ToolCategory.SECURITY,
    path: '/protect-pdf'
  },
  {
    id: 'unlock-pdf',
    title: 'Unlock PDF',
    description: 'Remove PDF password security, giving you the freedom to use your PDFs.',
    icon: Unlock,
    category: ToolCategory.SECURITY,
    path: '/unlock-pdf'
  },
  {
    id: 'edit-pdf',
    title: 'Edit PDF',
    description: 'Add text, images, shapes or freehand annotations to a PDF document.',
    icon: Type,
    category: ToolCategory.ORGANIZE,
    path: '/edit-pdf'
  },
   {
    id: 'rotate-pdf',
    title: 'Rotate PDF',
    description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!',
    icon: RotateCw,
    category: ToolCategory.ORGANIZE,
    path: '/rotate-pdf'
  },
   {
    id: 'html-to-pdf',
    title: 'HTML to PDF',
    description: 'Convert webpages or HTML files to PDF documents.',
    icon: FileCode,
    category: ToolCategory.CONVERT_TO_PDF,
    path: '/html-to-pdf'
  }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "Marketing Manager",
    content: "DocuFlow has completely streamlined our document workflow. The compression tool is a lifesaver for email attachments."
  },
  {
    name: "David Chen",
    role: "Legal Consultant",
    content: "The security features are top-notch. I can encrypt client contracts in seconds. Highly recommended."
  },
  {
    name: "Elena Rodriguez",
    role: "Student",
    content: "I use the Merge PDF tool daily for my assignments. It's fast, free, and looks great on mobile."
  }
];
