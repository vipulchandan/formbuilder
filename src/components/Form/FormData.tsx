import type { FormValues } from "../../types/form.types";

interface FormDataProps {
    data: FormValues
}

const FormData = ({ data }: FormDataProps) => {
    return (
        <div className="form-data">
            <h2>FORM DATA</h2>
            <p>Name: {data.name}</p>
            <p>AGe: {data.age}</p>
            <p>Email: {data.email}</p>
            <p>Phone Number: {data.phone}</p>
        </div>
    )
}

export default FormData