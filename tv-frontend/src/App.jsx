import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Scanner from './components/Scanner'
import RegisterTV from './pages/RegisterTV'

// Security: If not logged in, send to login page
const PrivateRoute = ({ children }) => {
    return localStorage.getItem('token') ? children : <Navigate to="/" />
}

const App = () => {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 font-sans">
                <Navbar />
                <div className="max-w-6xl mx-auto p-4">
                    <Routes>
                        <Route path="/" element={<Login />} />
                        <Route path="/scanner" element={
                            <PrivateRoute>
                                <Scanner />
                            </PrivateRoute>
                        } />
                        <Route path="/register" element={<PrivateRoute><RegisterTV /></PrivateRoute>} />
                    </Routes>
                </div>
            </div>
        </Router>
    )
}

export default App