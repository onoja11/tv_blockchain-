import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate()
    
    // SAFETY CHECK: Get the raw string first
    const userString = localStorage.getItem('user')
    
    // ONLY PARSE IF: It exists AND it's not the broken "[object Object]" string
    let user = null
    try {
        if (userString && userString !== "[object Object]") {
            user = JSON.parse(userString)
        }
    } catch (e) {
        console.error("Failed to parse user data", e)
        user = null
    }

    const logout = () => {
        localStorage.clear()
        navigate('/')
    }

    return (
        <nav className="bg-indigo-700 text-white shadow-lg p-4 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold tracking-tighter flex items-center gap-2">
                    <span className="bg-white text-indigo-700 px-2 py-0.5 rounded">TV</span>
                    BLOCKCHAIN
                </Link>

                <div className="flex items-center space-x-6">
                    {user ? (
                        <>
                            <Link to="/scanner" className="hover:text-indigo-200 font-medium transition">Scanner</Link>
                            <div className="h-6 w-[1px] bg-indigo-500"></div>
                            <div className="flex flex-col items-end">
                                <span className="text-sm font-bold leading-none">{user.name}</span>
                                <span className="text-[10px] uppercase tracking-widest text-indigo-300">{user.role}</span>
                            </div>
                            <button 
                                onClick={logout} 
                                className="bg-red-500 px-4 py-1.5 rounded-md hover:bg-red-600 text-sm font-bold transition shadow-md"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/" className="bg-white text-indigo-700 px-5 py-1.5 rounded-md font-bold hover:bg-indigo-50 transition shadow-md">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar