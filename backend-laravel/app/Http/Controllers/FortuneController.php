<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Fortune;
use App\Models\FortuneHistory;

class FortuneController extends Controller
{
    public function random(Request $request)
    {
        // Traer un mensaje aleatorio de la tabla 'fortunes'
        $fortune = Fortune::inRandomOrder()->first();

        if (!$fortune) {
            return response()->json([
                'success' => false,
                'fortune' => 'No hay mensajes disponibles'
            ]);
        }

        // Registrar en el historial si hay un usuario autenticado
        $userId = $request->header('User-Id');

        if ($userId) {
            FortuneHistory::create([
                'user_id' => $userId,
                'fortune_id' => $fortune->id,
                'shown_at' => now()
            ]);
        }

        return response()->json([
            'success' => true,
            'fortune' => $fortune->message
        ]);
    }

    // Historial personal del usuario
    public function userHistory(Request $request)
    {
        $userId = $request->header('User-Id');

        if (!$userId) {
            return response()->json([
                'success' => false,
                'message' => 'No autenticado'
            ], 401);
        }

        $history = FortuneHistory::where('user_id', $userId)
            ->with('fortune')
            ->orderBy('shown_at', 'desc')
            ->paginate(20);

        return response()->json([
            'success' => true,
            'history' => $history->items(),
            'pagination' => [
                'current_page' => $history->currentPage(),
                'last_page' => $history->lastPage(),
                'per_page' => $history->perPage(),
                'total' => $history->total(),
                'from' => $history->firstItem(),
                'to' => $history->lastItem()
            ]
        ]);
    }
}
