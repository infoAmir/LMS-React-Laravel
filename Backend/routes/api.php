<?php

use App\Http\Controllers\Front\AccountController;
use App\Http\Controllers\Front\CourseCountroller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::post('/Register', [AccountController::class, 'Register']);

Route::post('/login', [AccountController::class, 'authenticate']);


Route::group(['middleware' => ['auth:sanctum']], function () {

    Route::get('/Courses/meta-data', [CourseCountroller::class, 'Metadata']);
    Route::post('/Courses', [CourseCountroller::class, 'store']);
    Route::get('/Courses/{id}', [CourseCountroller::class, 'showCourse']);
    Route::put('/Courses/{id}', [CourseCountroller::class, 'update']);
});



 

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
