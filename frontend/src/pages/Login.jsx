import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api';
import { validateLogin } from '../validation';
import './Auth.css';

const NETFLIX_REDIRECT = 'https://netflix-clone-coral-six.vercel.app/';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validateLogin(form);
    if (validationErrors) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    const { ok, status, data } = await login({
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
    });

    if (ok && status === 200) {
      window.location.href = NETFLIX_REDIRECT;
      return;
    }
    setSubmitError(data?.message || 'Login failed. Please try again.');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Login</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="username">User</label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              autoComplete="username"
            />
            {errors.username && <span className="error">{errors.username}</span>}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              autoComplete="email"
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              autoComplete="current-password"
            />
            {errors.password && <span className="error">{errors.password}</span>}
          </div>
          {submitError && <p className="submit-error">{submitError}</p>}
          <button type="submit" className="btn-primary">Login</button>
        </form>
        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
