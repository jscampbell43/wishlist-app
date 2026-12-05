import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { itemAPI } from '../services/api'
import { useAuth } from '../contexts/AuthContext'
import Navigation from '../components/Navigation'

function Wishlist() {
  const [items, setItems] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()
  const { userId, logout, loading: authLoading } = useAuth()
  const finalUserId = userId

  useEffect(() => {
    // Only load items when auth context is done loading
    if (!authLoading) {
      loadItems()
    }
  }, [userId, authLoading])

  const loadItems = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await itemAPI.getItemByUser(finalUserId)
      setItems(response.data)
    } catch (err) {
      // Handle validation errors from GlobalExceptionHandler
      if (err.response && err.response.data) {
        if (err.response.data.errors) {
          const firstError = Object.values(err.response.data.errors)[0]
          setError(firstError)
        } else if (err.response.data.message) {
          setError(err.response.data.message)
        } else {
          setError('Failed to load items')
        }
      } else {
        setError('Failed to load items')
    }
    console.error('Error loading items:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadItems()
      return
    }

    setLoading(true)
    setError('')
    try {
      const response = await itemAPI.getItemByList(searchTerm, finalUserId)
      setItems(response.data)
    } catch (err) {
      if(err.response && err.response.data){
        if(err.response.data.errors){
          const firstError = Object.values(err.response.data.errors)[0]
          setError(firstError)
        } else if (err.response.data.message){
          setError(err.response.data.message)
        } else {
          setError('Failed to search items')
        }
      } else {
        setError('Failed to search items')
      }
      console.error('Error searching items:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleItemUpdate = async (item) => {
    navigate('/update-item', { state: item})
  }

  const handleItemDelete = async (item) => {
    setError('')
    setSuccess('')
    
     // Add confirmation dialog before deleting account
    if (!window.confirm('Are you sure you want to delete your this item? This action cannot be undone.')) {
      return
    }
    
    setLoading(true)
    
    try {
      const result = await itemAPI.deleteItem(item)
      setSuccess('Item deleted successfully!')
      // Remove the deleted item from the items array
      setItems(items.filter(i => i.id !== item.id))
      setLoading(false) 
    } catch (err) {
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
        setError('Something went wrong, please try again!')
      }
      console.error('Delete error:', err)
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="flex-1 bg-[#3B3B3B] p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-[#649ECE]">Wishlist</h1>

        <Navigation />

        <button
          onClick={handleLogout}
          className="bg-[#B26B57] text-white font-bold py-2 px-4 rounded-md hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-500 mb-6"
        >
          Logout
        </button>

        <div className="bg-[#FF8F33] rounded-lg shadow-md p-6 mb-6">
          <div className="flex gap-4 mb-4">
            <input
              type="text"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter list name to search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              onClick={handleSearch}
              className="bg-[#3B80BA] text-[#E0E0E0] font-bold py-2 px-4 rounded-md hover:bg-[#649ECE] focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Search
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-[#B26B57] border border-red-400 text-red-800 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-[#20C543] border border-yellow-400 text-[#1F0E00] px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-600">Loading...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-[#FF8F33] rounded-lg shadow-md p-6">
            <p className="text-[#1F0E00]">
              {searchTerm
                ? "There don't seem to be any items in this list"
                : "You don't appear to have any items, go add some!"}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col bg-[#FF8F33] rounded-lg shadow-md p-6 w-full">
                <h3 className="text-xl font-semibold mb-2 truncate text-[#5C2A00]">{item.name}</h3>
                <div className="flex space-x-6">
                  <div className="shrink-0 w-32">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-w-40 max-h-40 w-auto h-auto mb-2 rounded"
                    />
                  )}
                  </div>
                  <div className="flex-1 min-w-0">
                    {item.link && (
                      <p className="mb-2 truncate text-[#1F0E00]">
                        Link:{' '}
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:text-blue-700"
                        >
                          {item.link}
                        </a>
                      </p>
                    )}
                    <div className="h-12 overflow-y-auto overflow-x-auto text-[#1F0E00] mb-2 break-words">
                    <p>{item.description}</p>
                    </div>
                    <p className="text-sm text-[#1F0E00] truncate">List: {item.listName}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleItemUpdate(item)}
                        className="mr-4 bg-[#3B80BA] text-[#E0E0E0] font-bold py-2 px-4 rounded-md hover:bg-[#649ECE] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        disabled={loading}
                      >
                        {loading ? 'Updating...' : 'Update'}
                      </button>
                      <button
                        onClick={() => handleItemDelete(item)}
                        className="bg-[#B26B57] text-white font-bold py-2 px-4 rounded-md hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                        disabled={loading}
                      >
                        {loading ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
