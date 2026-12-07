import { Info } from 'lucide-react';
import toast from 'react-hot-toast';

export const notify = {
  success: (message: string) => toast.success(message),
  error: (message: string) => toast.error(message),
  info: (message: string) =>
    toast(message, { icon: <Info size={32} strokeWidth={1.5} className="text-gblue" /> }),
};