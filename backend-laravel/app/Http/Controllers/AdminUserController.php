<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class AdminUserController extends Controller
{
    // Listar todos los usuarios
    public function index()
    {
        $users = User::orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'success' => true,
            'users' => $users
        ]);
    }

    // Cambiar rol de usuario
    public function changeRole(Request $request, $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Usuario no encontrado'
            ], 404);
        }

        // Proteger cuenta admin principal
        if ($user->email === 'admin@fortuna.com') {
            return response()->json([
                'success' => false,
                'message' => 'No se puede modificar el rol del administrador principal'
            ], 403);
        }

        $request->validate([
            'role' => 'required|in:usuario,admin'
        ]);

        $user->role = $request->role;
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Rol actualizado correctamente',
            'user' => $user
        ]);
    }

    // Eliminar usuario
    public function destroy($id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Usuario no encontrado'
            ], 404);
        }

        // Proteger cuenta admin principal
        if ($user->email === 'admin@fortuna.com') {
            return response()->json([
                'success' => false,
                'message' => 'No se puede eliminar el administrador principal'
            ], 403);
        }

        $user->delete();

        return response()->json([
            'success' => true,
            'message' => 'Usuario eliminado correctamente'
        ]);
    }
}