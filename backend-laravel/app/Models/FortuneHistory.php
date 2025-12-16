<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FortuneHistory extends Model
{
    use HasFactory;

    protected $table = 'fortune_history';

    // No usamos timestamps automáticos (created_at, updated_at)
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'fortune_id',
        'shown_at',
    ];

    protected $casts = [
        'shown_at' => 'datetime',
    ];

    // Relación con User
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relación con Fortune
    public function fortune()
    {
        return $this->belongsTo(Fortune::class);
    }
}