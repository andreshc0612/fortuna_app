<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Fortune extends Model
{
    use HasFactory;

    protected $table = 'fortunes';

    // Solo usamos created_at, no updated_at
    const UPDATED_AT = null;

    protected $fillable = ['message', 'language'];

    protected $casts = [
        'created_at' => 'datetime',
    ];

    // Relación con el historial
    public function history()
    {
        return $this->hasMany(FortuneHistory::class);
    }
}