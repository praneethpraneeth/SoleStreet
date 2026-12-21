
import React, { useState } from 'react';
import './Login.css';

function Login({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showEmail, setShowEmail] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
  });

  // EMAIL VALIDATION
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // PASSWORD RULES
  const passwordRules = [
    {
      label: 'At least 8 characters',
      valid: formData.password.length >= 8,
    },
    {
      label: 'One uppercase letter (A-Z)',
      valid: /[A-Z]/.test(formData.password),
    },
    {
      label: 'One lowercase letter (a-z)',
      valid: /[a-z]/.test(formData.password),
    },
    {
      label: 'One number (0-9)',
      valid: /[0-9]/.test(formData.password),
    },
    {
      label: 'One special character (@#$! etc.)',
      valid: /[^A-Za-z0-9]/.test(formData.password),
    },
  ];

  const strongPassword = passwordRules.every(
    (rule) => rule.valid
  );

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError('');
  };

  // LOGIN / REGISTER
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const email = formData.email.trim().toLowerCase();

    // CHECK EMAIL FORMAT
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!formData.password) {
      setError('Please enter your password.');
      return;
    }

    let users = [];

    try {
      users = JSON.parse(
        localStorage.getItem('solestreet_users') || '[]'
      );
    } catch {
      users = [];
    }

    // LOGIN
    if (isLogin) {
      const user = users.find(
        (u) =>
          u.email === email &&
          u.password === formData.password
      );

      if (!user) {
        setError('Invalid email or password.');
        return;
      }

      localStorage.setItem(
        'solestreet_current_user',
        JSON.stringify(user)
      );

      onAuthSuccess(user);
      return;
    }

    // REGISTRATION VALIDATION
    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }

    if (!strongPassword) {
      setError('Please follow all password rules.');
      return;
    }

    const existingUser = users.find(
      (u) => u.email === email
    );

    if (existingUser) {
      setError('Email already registered. Please login.');
      setIsLogin(true);
      return;
    }

    // CREATE ACCOUNT
    const newUser = {
      id: Date.now(),
      name: formData.name.trim(),
      email,
      mobile: formData.mobile,
      password: formData.password,
    };

    localStorage.setItem(
      'solestreet_users',
      JSON.stringify([...users, newUser])
    );

    localStorage.setItem(
      'solestreet_current_user',
      JSON.stringify(newUser)
    );

    onAuthSuccess(newUser);
  };

  return (
    <section className="auth-section">
      <div className="auth-card">

        <h1>SOLESTREET.</h1>

        <p className="auth-subtitle">
          Welcome to your footwear destination!
        </p>

        {/* LOGIN / REGISTER */}
        <div className="auth-tabs">

          <button
            type="button"
            className={isLogin ? 'active' : ''}
            onClick={() => {
              setIsLogin(true);
              setError('');
            }}
          >
            LOGIN
          </button>

          <button
            type="button"
            className={!isLogin ? 'active' : ''}
            onClick={() => {
              setIsLogin(false);
              setError('');
            }}
          >
            REGISTER
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          {!isLogin && (
            <>
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              {/* MOBILE */}
              <label>Mobile Number</label>

              <input
                type="tel"
                name="mobile"
                placeholder="Enter 10-digit mobile number"
                pattern="[0-9]{10}"
                maxLength="10"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </>
          )}

          {/* EMAIL */}
          <label>Email Address</label>

          <div className="auth-input-wrap">
            <input
              type={showEmail ? 'email' : 'password'}
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />

            <button
              type="button"
              className="auth-toggle"
              onClick={() => setShowEmail(!showEmail)}
            >
              {showEmail ? 'Hide' : 'Show'}
            </button>
          </div>

          <small className="auth-help">
            Example: username@gmail.com
          </small>

          {/* PASSWORD */}
          <label>Password</label>

          <div className="auth-input-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              autoComplete={
                isLogin ? 'current-password' : 'new-password'
              }
              required
            />

            <button
              type="button"
              className="auth-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          {/* PASSWORD RULES - REGISTRATION */}
          {!isLogin && (
            <div className="password-rules">

              <strong>Password must contain:</strong>

              {passwordRules.map((rule) => (
                <p
                  key={rule.label}
                  className={rule.valid ? 'rule-valid' : 'rule-invalid'}
                >
                  {rule.valid ? '✓' : '○'} {rule.label}
                </p>
              ))}

            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            className="auth-submit"
          >
            {isLogin ? 'LOGIN' : 'CREATE ACCOUNT'}
          </button>

        </form>

      </div>
    </section>
  );
}

export default Login;
