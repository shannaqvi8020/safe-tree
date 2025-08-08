
import React, { createContext, useContext, useState, useRef } from 'react';

interface FormContextType {
  showForm: boolean;
  setShowForm: (show: boolean) => void;
  triggerForm: () => void;
  formRef: React.RefObject<HTMLDivElement>;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const triggerForm = () => {
    setShowForm(true);
    setTimeout(() => {
      try {
        if (formRef.current) {
          // Use scrollIntoView with fallback to window.scrollTo
          if (formRef.current.scrollIntoView) {
            formRef.current.scrollIntoView({ 
              behavior: 'smooth', 
              block: 'center' 
            });
          } else {
            // Fallback for older browsers - scroll to element position
            const rect = formRef.current.getBoundingClientRect();
            const elementTop = rect.top + window.pageYOffset;
            window.scrollTo({
              top: elementTop,
              behavior: 'smooth'
            });
          }
        }
      } catch (error) {
        console.warn('Error scrolling to form:', error);
        // Silent fallback - don't break the user experience
      }
    }, 100);
  };

  return (
    <FormContext.Provider value={{ showForm, setShowForm, triggerForm, formRef }}>
      {children}
    </FormContext.Provider>
  );
};

export const useForm = () => {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useForm must be used within a FormProvider');
  }
  return context;
};
