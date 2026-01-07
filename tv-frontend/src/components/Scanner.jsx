import React, { useEffect, useState } from 'react'
import { Html5QrcodeScanner } from "html5-qrcode"
import { ethers } from "ethers"
import axios from 'axios'

const Scanner = () => {
    const [status, setStatus] = useState("Ready to Scan")
    const [loading, setLoading] = useState(false)

    // Replace with your actual Deployed Address from Hardhat
    const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"
    
    const ABI = ["function acceptCustody(string memory _tvId) public"]

    useEffect(() => {
        const scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 })
        scanner.render(onScanSuccess)

        async function onScanSuccess(decodedText) {
            scanner.clear()
            handleBlockchainHandshake(decodedText)
        }
    }, [])

    const handleBlockchainHandshake = async (tvId) => {
        setLoading(true)
        try {
            // 1. Connect to MetaMask
            setStatus("Requesting Signature...")
            const provider = new ethers.BrowserProvider(window.ethereum)
            const signer = await provider.getSigner()
            const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)

            // 2. Write to Blockchain
            const tx = await contract.acceptCustody(tvId)
            setStatus("Mining on Blockchain...")
            await tx.wait()

            // 3. Log to Laravel API
            setStatus("Updating Local Records...")
            const token = localStorage.getItem('token') // Assumes you logged in
            await axios.post('http://tv-api.test/api/log-scan', {
                tv_id: tvId,
                status: 'Accepted',
                hash: tx.hash
            }, {
                headers: { Authorization: `Bearer ${token}` }
            })

            setStatus(`TV ${tvId} successfully transferred!`)
        } catch (error) {
            console.error(error)
            setStatus("Transaction Failed. Try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">TV Tracker</h1>
                
                <div id="reader" className="overflow-hidden rounded-lg border-2 border-dashed border-gray-300"></div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-800 text-center">
                        {loading ? "Processing..." : status}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Scanner