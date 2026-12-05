import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'



function Signup() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordAgain, setPasswordAgain] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { signup } = useAuth()

  const validateForm = () => {
    if (!username.trim()) {
      setError('Username is required!')
      return false
    }
    if (!password) {
      setError('Password is required!')
      return false
    }
    if (password !== passwordAgain) {
      setError('Passwords must match!')
      return false
    }
    setError('')
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSuccess('')

    // Prevent multiple submissions
    if (loading) {
      return
    }

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const result = await signup(username, password, 'USER')

      if (result.success) {
        // Success - Backend returns UserResponse object
        setSuccess('User successfully added! Redirecting to login...')
        // Keep button disabled during redirect
        setTimeout(() => {
          navigate('/')
        }, 2000)
      } else {
        // Error - Handle the response from AuthContext
        const response = result.response
        if (response.data.errors) {
          const firstError = Object.values(response.data.errors)[0]
          setError(firstError)
        } else if (response.data.message) {
          if (response.data.message.includes('already exists')) {
            setError('Username already exists. Please choose a different username.')
          } else {
            setError(response.data.message)
          }
        } else {
          setError('Something went wrong, please try again.')
        }
        setLoading(false)
      }
    } catch (err) {
      // Handle network errors or unexpected errors
      if (err.response && err.response.data) {
        if (err.response.data.errors) {
          const firstError = Object.values(err.response.data.errors)[0]
          setError(firstError)
        } else if (err.response.data.message) {
          setError(err.response.data.message)
        } else {
          setError('Something went wrong, please try again.')
        }
      } else {
        setError('Something went wrong, please try again.')
      }
      console.error('Signup error:', err)
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center bg-[#3B3B3B]">
      <div className="bg-[#FF8F33] p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-[#1F0E00]">Sign Up</h1>

        {error && (
          <div className="bg-[#B26B57] border border-red-400 text-red-800 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-[#20C543] border border-yellow-400 text-[#1F0E00] px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-[#5C2A00] font-bold mb-2">
              Desired Username:
            </label>
            <input
              type="text"
              id="username"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3B80BA]"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-[#5C2A00] font-bold mb-2">
              Password:
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3B80BA]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="passwordAgain" className="block text-[#5C2A00] font-bold mb-2">
              Password Again:
            </label>
            <input
              type="password"
              id="passwordAgain"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3B80BA]"
              value={passwordAgain}
              onChange={(e) => setPasswordAgain(e.target.value)}
              placeholder="Confirm password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#3B80BA] text-[#E0E0E0] font-bold py-2 px-4 rounded-md hover:bg-[#649ECE] focus:outline-none focus:ring-2 focus:ring-[#3B80BA] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400"
            disabled={loading}
          >
            {loading ? 'Signing up...' : 'Sign up!'}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-[#1F0E00]">
            Already have an account?{' '}
            <a href="/" className="text-[#3B80BA] hover:text-[#649ECE]">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup
