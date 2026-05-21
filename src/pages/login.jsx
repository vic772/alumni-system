import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useState } from 'react'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.email || !form.password) {
      return setError('Please fill in all fields')
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    })

    if (error) {
      setError(error.message)
    } else {
      setError('')
      navigate('/dashboard')
      console.log('User:', data.user)
      // If using react-router: navigate('/dashboard')
    }
  }

  return (
    <div style={{ fontFamily: 'Arial', background: '#f0f2f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '400px', background: 'white', padding: '35px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '25px' }}>Login</h2>
        
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ddd' }}
          />
          
          <input
            type={showPass ? 'text' : 'password'}
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ddd' }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <label>
              <input 
                type="checkbox" 
                checked={remember} 
                onChange={() => setRemember(!remember)} 
              /> Remember me
            </label>
            <button 
              type="button" 
              onClick={() => setShowPass(!showPass)}
              style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#1877f2' }}
            >
              {showPass ? 'Hide' : 'Show'} Password
            </button>
          </div>

          {error && <p style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}

          <button 
            type="submit" 
            style={{ width: '100%', padding: '12px', background: '#1877f2', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Login
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          Don’t have an account? <Link to="/register">Sign up</Link>
        </p>
      </div>
    </div>
  )
}