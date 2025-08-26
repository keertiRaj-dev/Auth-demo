import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import TextInput from "../components/TextInput";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";
import { validateUserName, validatePassword } from "../Utils/Validation.js";
import { authenticate } from "../Services/auth";
import "../styles.css"


export default function LoginPage() {
    const [values, setValues] = useState({ username: "", password: "" });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [formError, setFormError] = useState("");
    const navigate = useNavigate();
    const location = useLocation();


    useEffect(() => {
        if (location.state?.flash) {
            navigate(location.pathname, { replace: true, state: {} });
        }
    }, [location, navigate]);


    function handleChange(e) {
        const { name, value } = e.target;
        setValues((v) => ({ ...v, [name]: value }));
    }


    function validateAll() {
        const e = {};
        e.username = validateUserName(values.username);
        e.password = validatePassword(values.password, values.username);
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
            authenticate(values);
            alert("Login successful ✅");
        } catch (err) {
            setFormError(err.message);
        }
    }


    return (
        <AuthLayout title="Login" subtitle="Sign in to continue">
            <form onSubmit={handleSubmit} className="form form--narrow" noValidate>
                {formError && <div className="form-error" role="alert">{formError}</div>}
                <TextInput
                    label="Username"
                    name="username"
                    value={values.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter username"
                    error={touched.username ? errors.username : null}
                />
                <PasswordInput
                    label="Password"
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter password"
                    error={touched.password ? errors.password : null}
                />
                <Button type="submit" className="signin-btn">LOGIN</Button>
                <p className="muted">
                    Don't have Account? <Link to="/signup">SignUp</Link>
                </p>
            </form>
        </AuthLayout>
    );
}