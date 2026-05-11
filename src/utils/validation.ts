import type { FormErrors, FormValues } from "../types/form.types";

export const validateForm = (value: FormValues): FormErrors => {
    const errors: FormErrors = {};

    const name = value.name.trim();
    if (!name) {
        errors.name = "Name is required";
    } else if (name.length < 3) {
        errors.name = "Name must be atleast 3 characters long";
    } else if (name.length > 50) {
        errors.name = "Name character should not be more than 50 character long";
    } else if (!/^[A-Za-z\s]+$/.test(name)) {
        errors.name = "Name can only contains character and letter"
    }

    const age = value.age.trim();
    if (!age) {
        errors.age = "AGe is required";
    } else if (!/^\d+$/.test(age)) {
        errors.age = "Age must be a number";
    } else if (Number(age) < 1 || Number(age) > 120) {
        errors.age = "Age must be between 1 to 120";
    }

    const email = value.email.trim();
    if (!email) {
        errors.email = "Email is required";
    } else if (email.length < 5) {
        errors.email = "EMail must be atleast 5 character long";
    } else if (email.length > 254) {
        errors.email = "EMail character must not be more than 254 character long";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
        errors.email = "Please enter a valid email address";
    }

    const phone = value.phone.trim();
    if (!phone) {
        errors.phone = "Phone number is required";
    } else if (!/^\d+$/.test(phone)) {
        errors.phone = "Phone number can only contains digit";
    } else if (phone.length !== 10) {
        errors.phone = "Phone number should be exactly 10 digit long";
    }

    return errors;
}