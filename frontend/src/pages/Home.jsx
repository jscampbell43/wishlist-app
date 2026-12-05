import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Navigation from '../components/Navigation'

function Home() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="flex-1 bg-[#3B3B3B] p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-[#649ECE]">Home</h1>

        <Navigation />

        <button
          onClick={handleLogout}
          className="bg-[#B26B57] text-white font-bold py-2 px-4 rounded-md hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-500 mb-6"
        >
          Logout
        </button>

        <div className="bg-[#FF8F33] rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4 text-[#1F0E00]">
            Welcome, {user?.username || 'User'}!
          </h2>
          <p className="text-[#1F0E00]">
            Use the navigation above to manage your wishlist items.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
