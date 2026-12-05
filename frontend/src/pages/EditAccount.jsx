import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { userAPI } from '../services/api'
import Navigation from '../components/Navigation'
import { useAuth } from '../contexts/AuthContext'

function EditAccount() {
  const {user, userId, update, deleteUser} = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (user?.username) {
      setUsername(user.username)
    }
  }, [user?.username])

  const handleLogout = async () => {
    try {
      await userAPI.logout()
      navigate('/')
    } catch (err) {
      console.error('Logout error:', err)
      navigate('/')
    }
  }

  const handleUpdate = async () => {
    setError('')
    setSuccess('')
    
    if (!username.trim() && !password) {
      setError('Enter Username and/or Password to update')
      return
    }
    
    setLoading(true)
    
    try {
      const result = await update(username, password)
      if (result.success) {
        setSuccess('Account updated successfully!')
        setTimeout(() => {
          navigate('/home')
        }, 2000)
      } else {
        const response = result.response
        if (response.data.errors) {
          const firstError = Object.values(response.data.errors)[0]
          setError(firstError)
        } else if (response.data.message) {
          setError(response.data.message)
        } else {
          setError('Something went wrong, please try again.')
        }
        setLoading(false)
      }
    } catch (err) {
      setError('Something went wrong, please try again!')
      console.error('Update error:', err)
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    setError('')
    setSuccess('')
    
     // Add confirmation dialog before deleting account
    if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      return
    }
    
    setLoading(true)
    
    try {
      const result = await deleteUser(username, password)
      if (result.success) {
        setSuccess('Account deleted successfully!')
        setTimeout(() => {
          navigate('/')
        }, 2000)
      } else {
        const response = result.response
        if (response.data.errors) {
          const firstError = Object.values(response.data.errors)[0]
          setError(firstError)
        } else if (response.data.message) {
          setError(response.data.message)
        } else {
          setError('Something went wrong, please try again.')
        }
        setLoading(false)
      }
    } catch (err) {
      setError('Something went wrong, please try again!')
      console.error('Update error:', err)
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 bg-[#3B3B3B] p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-[#649ECE]">Edit Account</h1>

        <Navigation />

        <button
          onClick={handleLogout}
          className="bg-[#B26B57] text-white font-bold py-2 px-4 rounded-md hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-500 mb-6"
        >
          Logout
        </button>

        <div className="bg-white rounded-lg shadow-md p-6 bg-[#FF8F33]">
          <h2 className="text-2xl font-semibold mb-4 text-[#1F0E00]">
            Enter new information and click "Update Account"
          </h2>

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

          <div className="mb-4">
            <label htmlFor="username" className="block text-[#5C2A00] font-bold mb-2">
              Username:
            </label>
            <input
              type="text"
              id="username"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3B80BA]"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter new username"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-[#5C2A00] font-bold mb-2">
              Password:
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3B80BA]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
            />
          </div>

          <button
            onClick={handleUpdate}
            className="w-full bg-[#3B80BA] text-[#E0E0E0] font-bold py-2 px-4 rounded-md hover:bg-[#649ECE] focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
            disabled={loading}
          >
            {loading ? 'Updating...' : 'Update Account'}
          </button>

          <hr className="my-6" />

          <p className="text-gray-600 mb-4">
            If you would like to delete your account click here
          </p>

          <button
            onClick={handleDelete}
            className="w-full bg-[#B26B57] text-white font-bold py-2 px-4 rounded-md hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            disabled={loading}
          >
            {loading ? 'Deleting Account...' : 'Delete Account'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditAccount
