import { useFormContext } from "../../context/FormContext";
import type { FormValues } from "../../types/form.types";
import ErrorMessage from "./ErrorMessage";

interface FormFieldProps {
    label: string;
    name: keyof FormValues;
    type: string;
    minLength?: number;
    maxLength?: number;
    inputMode?: 'text' | 'numeric' | 'tel' | 'email';
}

const FormField = ({ label, name, type, minLength, maxLength, inputMode }: FormFieldProps) => {

    const { values, errors, handleChange } = useFormContext();
    return (
        <div className="form-field">
            <label className="form-label">{label}</label>
            <input
                className="form-input"
                name={name}
                type={type}
                value={values[name]}
                minLength={minLength}
                maxLength={maxLength}
                inputMode={inputMode}
                onChange={handleChange}
            />
            <ErrorMessage message={errors[name]} />
        </div>
    )
}

export default FormField