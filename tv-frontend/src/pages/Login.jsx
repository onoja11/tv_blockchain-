import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setError('') // Clear previous errors
        try {
            // Ensure this URL matches your Laravel serve address
            const res = await axios.post('http://tv-api.test/api/login', { email, password })
            
            // Save Token
            localStorage.setItem('token', res.data.token)
            
            // CRITICAL FIX: Convert Object to String before saving
            localStorage.setItem('user', JSON.stringify(res.data.user))
            
            navigate('/scanner')
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials. Check your email/password.')
        }
    }

    return (
        <div className="flex items-center justify-center min-h-[80vh] bg-gray-50">
            <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Staff Login</h2>
                
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
                        {error}
                    </div>
                )}

                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Email Address</label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition" 
                        placeholder="driver@truck.com" 
                        required 
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition" 
                        placeholder="********" 
                        required 
                    />
                </div>

                <button 
                    type="submit" 
                    className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition shadow-lg active:scale-95"
                >
                    Login to System
                </button>
            </form>
        </div>
    )
}

export default Login