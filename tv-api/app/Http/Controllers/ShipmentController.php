<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Shipment;

class ShipmentController extends Controller {
    public function logScan(Request $request) {
        $request->validate([
            'tv_id' => 'required',
            'tx_hash' => 'required', // The proof from the blockchain
            'status' => 'required'
        ]);

        $shipment = Shipment::create([
            'tv_id' => $request->tv_id,
            'user_id' => auth()->id(),
            'handler_wallet' => auth()->user()->wallet_address,
            'tx_hash' => $request->tx_hash,
            'status' => $request->status,
        ]);

        return response()->json(['message' => 'Scan recorded locally!', 'data' => $shipment]);
    }

    public function getHistory($tvId) {
        return Shipment::where('tv_id', $tvId)->with('user')->get();
    }
}