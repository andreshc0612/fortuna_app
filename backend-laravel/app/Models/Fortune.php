<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Fortune extends Model
{
    use HasFactory;

    protected $table = 'fortunes';

    protected $fillable = ['message', 'language'];
}