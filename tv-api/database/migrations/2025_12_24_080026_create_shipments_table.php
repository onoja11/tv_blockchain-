<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('shipments', function (Blueprint $table) {
            $table->id();
            $table->string('tv_id');             // QR Code ID
            $table->foreignId('user_id');        // Who scanned it
            $table->string('handler_wallet');    // Wallet used at time of scan
            $table->string('tx_hash');           // Blockchain Receipt (The "Proof")
            $table->string('status');            // 'Accepted', 'Damaged', or 'Delivered'
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('shipments');
    }
};
