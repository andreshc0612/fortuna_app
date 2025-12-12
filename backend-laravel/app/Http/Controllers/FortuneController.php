<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Fortune;

class FortuneController extends Controller
{
    public function random()
    {
        // Traer un mensaje aleatorio de la tabla 'fortunes'
        $fortune = Fortune::inRandomOrder()->first();

        if ($fortune) {
            return response()->json([
                'success' => true,
                'fortune' => $fortune->message
            ]);
        }

        return response()->json([
            'success' => false,
            'fortune' => 'No hay mensajes disponibles'
        ]);
    }
}
