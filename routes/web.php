<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

use App\Http\Controllers\SpaController;

Route::get('/', [SpaController::class, 'index']);

// SPA fallback: any unknown route serves the React app
Route::get('/{any}', [SpaController::class, 'index'])->where('any', '.*');
