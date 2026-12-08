import { Link } from "react-router-dom";

export default function AuthLayout({ title, description, footer, children }) {
  return (
    <main className="auth-page">
      <Link to="/" className="site-title">
        Web System Development Final Project
      </Link>
      <section className="auth-card">
        <h1>{title}</h1>
        <p className="subtitle">{description}</p>
        {children}
        <p className="auth-footer">{footer}</p>
      </section>
    </main>
  );
}
