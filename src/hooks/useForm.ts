import React, { useState } from "react"
import type { FormErrors, FormValues } from "../types/form.types"
import { validateForm } from "../utils/validation";

const initialValues: FormValues = {
    name: "",
    age: "",
    email: "",
    phone: ""
}

export const useForm = () => {
    const [values, setValues] = useState<FormValues>(initialValues);
    const [errors, setErrors] = useState<FormErrors>({});
    const [data, setData] = useState<FormValues | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        const errors = validateForm(values);
        setErrors(errors);
        if(Object.keys(errors).length === 0) {
            setData(values);
            setValues(initialValues);
        };
    };

    const handleReset = () => {
        setValues(initialValues);
        setErrors({});
        setData(null);
    }

    return {
        values,
        errors,
        data,
        handleChange,
        handleSubmit,
        handleReset
    }
}