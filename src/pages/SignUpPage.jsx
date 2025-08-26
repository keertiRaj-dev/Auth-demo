import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import TextInput from "../components/TextInput";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";
import {
    validateName,
    validateUserName,
    validateEmail,
    validatePhone,
    validatePassword,
    validateConfirmPassword,
} from "../Utils/Validation.js";
import { registerUser } from "../Services/auth";


export default function SignUpPage() {
    const [values, setValues] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        confirm: "",
    });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [formError, setFormError] = useState("");
    const navigate = useNavigate();


    function handleChange(e) {
        const { name, value } = e.target;
        setValues((v) => ({ ...v, [name]: value }));
    }
    function validateAll() {
        const e = {};
        e.name = validateName(values.name);
        e.username = validateUserName(values.username);
        e.email = validateEmail(values.email);
        e.phone = validatePhone(values.phone);
        e.password = validatePassword(values.password, values.username);
        e.confirm = validateConfirmPassword(values.confirm, values.password);
        setErrors(e);
        return !Object.values(e).some(Boolean);
    }


    function handleBlur(e) {
        const { name } = e.target;
        setTouched((t) => ({ ...t, [name]: true }));
        validateAll();
    }


    function handleSubmit(e) {
        e.preventDefault();
        setFormError("");
        if (!validateAll()) return;
        try {
            registerUser({
                name: values.name,
                username: values.username,
                email: values.email,
                phone: values.phone,
                password: values.password,
            });
            navigate("/login", { replace: true, state: { flash: "Account created! Please log in." } });
        } catch (err) {
            setFormError(err.message);
        }
    }
    return (
        <AuthLayout subtitle="Create new Account">
            <form onSubmit={handleSubmit} className="form" noValidate>
                {formError && <div className="form-error" role="alert">{formError}</div>}
                <div className="grid">
                    <TextInput
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="NAME"
                        error={touched.name ? errors.name : null}
                    />
                    <TextInput
                        name="username"
                        value={values.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="USERNAME"
                        error={touched.username ? errors.username : null}
                    />
                    <TextInput
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="EMAIL"
                        error={touched.email ? errors.email : null}
                        type="email"
                    />
                    <TextInput
                        name="phone"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="PHONE NO."
                        error={touched.phone ? errors.phone : null}
                    />
                    <PasswordInput
                        label="New Password"
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Create password"
                        error={touched.password ? errors.password : null}
                    />
                    <PasswordInput
                        label="Confirm New Password"
                        name="confirm"
                        value={values.confirm}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Re-enter password"
                        error={touched.confirm ? errors.confirm : null}
                    />
                </div>

                <Button type="submit" className="signup-btn">SIGN UP</Button>

            </form>
        </AuthLayout>
    );
}