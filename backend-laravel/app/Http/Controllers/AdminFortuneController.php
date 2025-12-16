<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Fortune;

class AdminFortuneController extends Controller
{
    // Listar todos los mensajes
    public function index()
    {
        $fortunes = Fortune::orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'success' => true,
            'fortunes' => $fortunes
        ]);
    }

    // Crear un nuevo mensaje
    public function store(Request $request)
    {
        $request->validate([
            'message' => 'required|string|min:10',
            'language' => 'nullable|string|max:10'
        ]);

        $fortune = Fortune::create([
            'message' => $request->message,
            'language' => $request->language ?? 'es'
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Mensaje creado correctamente',
            'fortune' => $fortune
        ], 201);
    }

    // Mostrar un mensaje específico
    public function show($id)
    {
        $fortune = Fortune::find($id);

        if (!$fortune) {
            return response()->json([
                'success' => false,
                'message' => 'Mensaje no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'fortune' => $fortune
        ]);
    }

    // Actualizar un mensaje
    public function update(Request $request, $id)
    {
        $fortune = Fortune::find($id);

        if (!$fortune) {
            return response()->json([
                'success' => false,
                'message' => 'Mensaje no encontrado'
            ], 404);
        }

        $request->validate([
            'message' => 'required|string|min:10',
            'language' => 'nullable|string|max:10'
        ]);

        $fortune->update([
            'message' => $request->message,
            'language' => $request->language ?? $fortune->language
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Mensaje actualizado correctamente',
            'fortune' => $fortune
        ]);
    }

    // Eliminar un mensaje
    public function destroy($id)
    {
        $fortune = Fortune::find($id);

        if (!$fortune) {
            return response()->json([
                'success' => false,
                'message' => 'Mensaje no encontrado'
            ], 404);
        }

        $fortune->delete();

        return response()->json([
            'success' => true,
            'message' => 'Mensaje eliminado correctamente'
        ]);
    }
}