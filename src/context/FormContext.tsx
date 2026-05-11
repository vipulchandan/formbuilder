import React, { createContext, useContext, type ReactNode } from 'react';
import { useForm } from '../hooks/useForm';
import type { FormValues, FormErrors } from '../types/form.types';

interface FormContextType {
    values: FormValues;
    errors: FormErrors;
    data: FormValues | null;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleSubmit: (e: React.SyntheticEvent<HTMLFormElement>) => void;
    handleReset: () => void;
}

const FormContext = createContext<FormContextType | null>(null);

interface FormProviderProps {
    children: ReactNode;
}

export const FormProvider = ({ children }: FormProviderProps) => {
    const form = useForm();
    console.log("form--->", form);
    return <FormContext.Provider value={form}>{children}</FormContext.Provider>;
};

export const useFormContext = () => {
    const context = useContext(FormContext);
    if (!context) {
        throw new Error('useFormContext must be used within a FormProvider');
    }
    return context;
};