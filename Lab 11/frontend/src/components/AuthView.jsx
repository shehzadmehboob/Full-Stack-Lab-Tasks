import { useState } from 'react';

export default function AuthView({ mode, onSwitchMode, onSubmitAuth }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const isSignup = mode === 'signup';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await onSubmitAuth(mode, { name, email, password });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container py-4">
      <div className="row g-4 align-items-stretch">
        <div className="col-lg-6 order-lg-1 order-2">
          <div className="auth-side p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
            <div>
              <h2>
                {isSignup
                  ? 'Started with a single brick.'
                  : 'Good to see you again.'}
              </h2>
              <p className="mt-3 mb-4">
                {isSignup
                  ? 'Quirkbox began on a messy desk, with one half-built model and a companion who wanted gifts that felt personal.'
                  : 'Your shelf is waiting. New little things arrive every week, each with a story of its own.'}
              </p>
            </div>
            <div
              className="ratio img-box"
              style={{ '--bs-aspect-ratio': '70%' }}
            >
              <img src="/img/story.png" alt="Quirkbox story" />
            </div>
          </div>
        </div>
        <div className="col-lg-6 order-lg-2 order-1 d-flex">
          <div className="auth-card p-4 p-md-5 w-100 align-self-center">
            <h1 className="h2">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="text-secondary mb-4">
              {isSignup
                ? 'Pick your type and start finding small cool stuff.'
                : 'Log in to keep browsing the shelf.'}
            </p>
            {error && <div className="alert alert-danger py-2">{error}</div>}
            <form onSubmit={handleSubmit}>
              {isSignup && (
                <input
                  className="form-control form-control-lg mb-3"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}
              <input
                className="form-control form-control-lg mb-3"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                className="form-control form-control-lg mb-3"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button className="btn btn-ink w-100 mt-2" type="submit">
                {isSignup ? 'Sign up' : 'Log in'}
              </button>
            </form>
            <p className="text-center mt-4 mb-0 text-secondary">
              {isSignup ? 'Already have an account? ' : 'New here? '}
              <button
                className="btn btn-link p-0 align-baseline"
                style={{ color: 'var(--teal)' }}
                onClick={() => onSwitchMode(isSignup ? 'login' : 'signup')}
              >
                {isSignup ? 'Log in' : 'Create an account'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}