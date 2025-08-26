import FieldError from "./FieldError";


export default function TextInput({
    label,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    error,
    type = "text",
}) {
    return (
        <div className="field">
            <label htmlFor={name} className="label">{label}</label>
            <input
                id={name}
                name={name}
                className={`input ${error ? "input--error" : ""}`}
                type={type}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                placeholder={placeholder}
                autoComplete="off"
            />
            <FieldError message={error} />
        </div>
    );
}