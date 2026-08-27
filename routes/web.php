<?php

use App\Http\Controllers\Auth\AuthenticationController;
use App\Http\Controllers\ChatController;
use Illuminate\Support\Facades\Route;

// Authentication Routes
Route::middleware('guest')->controller(AuthenticationController::class)->group(function(){
    Route::get('/login', 'loginView')->name('login');
    Route::post('/login', 'login')->name('login.submit');
    Route::get('/register', 'registerView')->name('register');
    Route::post('/register', 'register')->name('register.store');
});
Route::post('/logout', [AuthenticationController::class, 'logout'])->name('logout');

// Chat Routes
Route::get('/', [ChatController::class, 'index'])->name('chat.index');
Route::middleware('auth')->controller(ChatController::class)->name('chat.')->group(function(){
    Route::post('/chat', 'store')->name('store');
    Route::get('/chat/{conversation}', 'show')->name('show');
});