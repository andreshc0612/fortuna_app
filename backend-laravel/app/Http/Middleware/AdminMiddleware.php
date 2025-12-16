<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        // Verificar que el usuario esté autenticado
        $userId = $request->header('User-Id');
        
        if (!$userId) {
            return response()->json([
                'success' => false,
                'message' => 'No autenticado'
            ], 401);
        }

        // Buscar el usuario
        $user = \App\Models\User::find($userId);

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Usuario no encontrado'
            ], 404);
        }

        // Verificar que sea admin
        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Acceso denegado. Solo administradores.'
            ], 403);
        }

        // Adjuntar el usuario al request para usarlo en el controlador
        $request->merge(['authenticated_user' => $user]);

        return $next($request);
    }
}