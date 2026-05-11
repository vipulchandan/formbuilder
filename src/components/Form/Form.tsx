import { FormProvider, useFormContext } from "../../context/FormContext";
import type { FormValues } from "../../types/form.types"
import FormData from "./FormData";
import FormField from "./FormField";

const fields: Array<{
    label: string;
    name: keyof FormValues;
    type: string;
    minLength?: number;
    maxLength?: number;
    inputMode?: 'text' | 'numeric' | 'tel' | 'email';
}> = [
        { label: "Name", name: "name", type: "text", minLength: 3, maxLength: 50 },
        { label: "Age", name: "age", type: "text", minLength: 1, maxLength: 3, inputMode: "numeric" },
        { label: "Email", name: "email", type: "email", minLength: 5, maxLength: 254 },
        { label: "Phone Number", name: "phone", type: "tel", maxLength: 10, inputMode: "numeric" }
    ]

const FormContent = () => {
    const { data, handleSubmit, handleReset } = useFormContext();
    console.log("data--->", data);

    return (
        <div>
            <form className="form-card" onSubmit={handleSubmit}>
                <h1 className="form-title">Form Builder</h1>

                {fields.map((field) => (
                    <FormField
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        type={field.type}
                        minLength={field.minLength}
                        maxLength={field.maxLength}
                        inputMode={field.inputMode}
                    />
                ))}

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">Submit</button>
                    <button type="button" className="btn" onClick={handleReset}>Reset</button>
                </div>
            </form>

            {data ? (
                <FormData data={data} />
            ) : null}
        </div>
    )
}

const Form = () => {
    return (
        <FormProvider>
            <FormContent />
        </FormProvider>
    )
}

export default Form