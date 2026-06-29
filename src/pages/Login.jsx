import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

// Supabase Auth is built around email addresses under the hood. Players only
// ever think in usernames, so each username is turned into a private
// placeholder address — invisible to the player, never shown anywhere.
function usernameToEmail(username) {
  return `${username.trim().toLowerCase()}@players.tileandboard.app`
}

export default function Login({ onSignedIn }) {
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const email = usernameToEmail(username)

    if (mode === 'signup') {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username } },
      })
      if (signUpError) {
        setError(
          signUpError.message.includes('already registered')
            ? 'That username is taken.'
            : signUpError.message
        )
      } else if (data.user) {
        await supabase.from('profiles').insert({ id: data.user.id, username })
        onSignedIn(data.user)
      }
    } else {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (signInError) {
        setError('Incorrect username or password.')
      } else {
        onSignedIn(data.user)
      }
    }
    setLoading(false)
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h1 className="auth-title">Tile &amp; Board</h1>
        <p className="auth-subtitle">Classic games, with people, anywhere.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Username
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              minLength={6}
              required
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <button
          type="button"
          className="auth-toggle"
          onClick={() => {
            setError('')
            setMode(mode === 'signup' ? 'signin' : 'signup')
          }}
        >
          {mode === 'signup' ? 'Already have an account? Sign in' : 'New here? Create an account'}
        </button>
      </div>
    </div>
  )
}
