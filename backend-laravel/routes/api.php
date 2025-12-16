<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\FortuneController;
use App\Http\Controllers\AdminFortuneController;
use App\Http\Controllers\AdminStatsController;

/*
|--------------------------------------------------------------------------
| Rutas Públicas
|--------------------------------------------------------------------------
*/

// Autenticación
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Obtener una fortuna aleatoria (requiere User-Id en header)
Route::get('/fortune', [FortuneController::class, 'random']);

// Historial personal del usuario (requiere User-Id en header)
Route::get('/fortune/history', [FortuneController::class, 'userHistory']);

/*
|--------------------------------------------------------------------------
| Rutas Protegidas - Solo Admin
|--------------------------------------------------------------------------
*/

Route::middleware(['admin'])->prefix('admin')->group(function () {
    
    // CRUD de mensajes de fortuna
    Route::get('/fortunes', [AdminFortuneController::class, 'index']);           // Listar todos
    Route::post('/fortunes', [AdminFortuneController::class, 'store']);          // Crear
    Route::get('/fortunes/{id}', [AdminFortuneController::class, 'show']);       // Ver uno
    Route::put('/fortunes/{id}', [AdminFortuneController::class, 'update']);     // Actualizar
    Route::delete('/fortunes/{id}', [AdminFortuneController::class, 'destroy']); // Eliminar

    // Estadísticas
    Route::get('/stats', [AdminStatsController::class, 'index']);                // Estadísticas generales
    Route::get('/history', [AdminStatsController::class, 'globalHistory']);      // Historial global
});

Route::middleware(['admin'])->prefix('admin')->group(function () {
    
    // CRUD de mensajes de fortuna
    Route::get('/fortunes', [AdminFortuneController::class, 'index']);
    Route::post('/fortunes', [AdminFortuneController::class, 'store']);
    Route::get('/fortunes/{id}', [AdminFortuneController::class, 'show']);
    Route::put('/fortunes/{id}', [AdminFortuneController::class, 'update']);
    Route::delete('/fortunes/{id}', [AdminFortuneController::class, 'destroy']);

    // Estadísticas
    Route::get('/stats', [AdminStatsController::class, 'index']);
    Route::get('/history', [AdminStatsController::class, 'globalHistory']);

    // NUEVO: Gestión de usuarios
    Route::get('/users', [App\Http\Controllers\AdminUserController::class, 'index']);
    Route::put('/users/{id}/role', [App\Http\Controllers\AdminUserController::class, 'changeRole']);
    Route::delete('/users/{id}', [App\Http\Controllers\AdminUserController::class, 'destroy']);
});

// Historial personal del usuario
Route::get('/user/history', [FortuneController::class, 'userHistory']);