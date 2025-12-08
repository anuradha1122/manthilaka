<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Index');
});

Route::get('/About-us', function () {
    return Inertia::render('About-us');
})->name('About-us');

Route::get('/Publications', function () {
    return Inertia::render('Publications');
})->name('Publications');

Route::get('/Timeline', function () {
    return Inertia::render('Timeline');
})->name('Timeline');

Route::get('/Patents', function () {
    return Inertia::render('Patents');
})->name('Patents');

Route::get('/Services', function () {
    return Inertia::render('Services');
})->name('Services');

Route::get('/Startups', function () {
    return Inertia::render('Startups');
})->name('Startups');

Route::get('/Courses', function () {
    return Inertia::render('Course-videos');
})->name('Courses');

Route::get('/Contact-us', function () {
    return Inertia::render('Contact-us');
})->name('Contact-us');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
