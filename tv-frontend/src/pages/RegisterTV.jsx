import React, { useState } from 'react'
import { ethers } from 'ethers'
import axios from 'axios'

const RegisterTV = () => {
    const [tvId, setTvId] = useState('')
    const [status, setStatus] = useState('')

    const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"
    
    const ABI = ["function startShipment(string memory _tvId) public"]

    const handleRegister = async (e) => {
        e.preventDefault()
        try {
            setStatus("1. Initializing on Blockchain...")
            const provider = new ethers.BrowserProvider(window.ethereum)
            const signer = await provider.getSigner()
            const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)

            // Step 1: Tell the Blockchain the TV exists
            const tx = await contract.startShipment(tvId)
            await tx.wait()

            setStatus("2. Saving to Laravel Database...")
            // Step 2: Record it in your Office Manager (Laravel)
            const token = localStorage.getItem('token')
            await axios.post('http://127.0.0.1:8000/api/log-scan', {
                tv_id: tvId,
                status: 'factory',
                hash: tx.hash
            }, {
                headers: { Authorization: `Bearer ${token}` }
            })

            setStatus(`SUCCESS: TV ${tvId} is now registered and ready for shipping!`)
            setTvId('') // Reset field
        } catch (err) {
            setStatus("Error: " + err.message)
        }
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Register New TV</h2>
            <form onSubmit={handleRegister}>
                <input 
                    type="text" 
                    value={tvId} 
                    onChange={(e) => setTvId(e.target.value)} 
                    placeholder="Enter Serial Number (e.g. TV-1001)"
                    className="w-full p-3 border rounded-lg mb-4 outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                />
                <button className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700">
                    Register & Start Tracking
                </button>
            </form>
            {status && <p className="mt-4 text-sm text-center text-indigo-600 font-mono">{status}</p>}
        </div>
    )
}

export default RegisterTV