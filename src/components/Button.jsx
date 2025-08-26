export default function Button({ children, onClick, type = "button", disabled, className }) {
    return (
        <button className={`btn${className ? ` ${className}` : ""}`} type={type} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
}