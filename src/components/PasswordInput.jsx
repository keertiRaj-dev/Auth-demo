import { useState } from "react";
import FieldError from "./FieldError";


export default function PasswordInput({ label, name, value, onChange, onBlur, error, placeholder }) {
    const [show, setShow] = useState(false);

    return (
        <div className="field">
            <label htmlFor={name} className="label">{label}</label>
            <div className="password">
                <input
                    id={name}
                    name={name}
                    className={`input ${error ? "input--error" : ""}`}
                    type={show ? "text" : "password"}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    placeholder={placeholder}
                    autoComplete="new-password"
                />
                <button
                    aria-label={show ? "Hide password" : "Show password"}
                    type="button"
                    className="eye"
                    onClick={() => setShow((s) => !s)}
                >
                    {show ? "🔒" : "👁️"}
                </button>
            </div>
            <FieldError message={error} />
        </div>
    );
}