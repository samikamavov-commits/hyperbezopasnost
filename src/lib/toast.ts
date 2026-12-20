import { createContext, useContext } from 'react';
export const ToastContext = createContext<{ notify: (m: string) => void }>({ notify: () => {} });
export const useToast = () => useContext(ToastContext);
