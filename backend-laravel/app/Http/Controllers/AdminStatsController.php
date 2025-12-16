<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\FortuneHistory;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class AdminStatsController extends Controller
{
    public function index()
    {
        // Total de mensajes mostrados
        $totalShown = FortuneHistory::count();

        // Top 5 mensajes más mostrados
        $topFortunes = FortuneHistory::select('fortune_id', DB::raw('count(*) as count'))
            ->groupBy('fortune_id')
            ->orderBy('count', 'desc')
            ->limit(5)
            ->with('fortune')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->fortune_id,
                    'message' => $item->fortune->message,
                    'count' => $item->count
                ];
            });

        // Cantidad de usuarios registrados
        $totalUsers = User::count();

        return response()->json([
            'success' => true,
            'stats' => [
                'total_shown' => $totalShown,
                'top_fortunes' => $topFortunes,
                'total_users' => $totalUsers
            ]
        ]);
    }

    // Historial global (todas las fortunas mostradas)
public function globalHistory()
{
    $history = FortuneHistory::with(['user', 'fortune'])
        ->orderBy('shown_at', 'desc')
        ->paginate(20); // 20 registros por página

    return response()->json([
        'success' => true,
        'history' => $history->items(), // Los datos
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