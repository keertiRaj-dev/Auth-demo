export default function AuthLayout({ title, subtitle, children }) {
    return (
        <div className="screen">
            <div className="card">
                <div className="card__header">
                    <h1>{title}</h1>
                    {subtitle && <p className="subtitle">{subtitle}</p>}
                </div>
                <div className="card__body">{children}</div>
            </div>
        </div>
    );
}