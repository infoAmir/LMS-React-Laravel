<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\categories;
use App\Models\Course;
use App\Models\Language;
use App\Models\Level;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;

class CourseCountroller extends Controller
{
    public function index() {}

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|min:5',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'error' => $validator->errors()

            ], 400);
        }

        $course = new Course();
        $course->title = $request->title;
        $course->status = 0;
        $course->userID = $request->user()->id;
        $course->save();

        return response()->json([
            'status' => 200,
            'data' => $course,
            'message' => 'Course Created Successfully',
        ], 200);
    }

    public function Metadata()
    {
        $categories = categories::all();
        $Level = Level::all();
        $Language = Language::all();

        return response()->json([
            'status' => 200,
            'category' => $categories,
            'level' => $Level,
            'language' => $Language,

        ], 200);
    }

    public function showCourse($id)
    {


        $course = Course::find($id);
        if ($course == null) {
            return response()->json([
                'status' => 404,
                'message' => 'Course not found',

            ], 404);
        }

        return response()->json([
            'status' => 200,
            'data' => $course,

        ], 200);
    }





    public function update($id, Request $request)
    {
        $course = Course::find($id);
        if ($course == null) {
            return response()->json([
                "status" => 404,
                'message' => 'Course is now exist',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|min:5| max:100',
            'category' => 'required',
            'level' => 'required',
            'language' => 'required',
            'sell_Price' => 'required',

        ]);

        if ($validator->fails()) {
            return response()->json([
                "status" => 400,
                "errors" => $validator->errors(),
            ], 400);
        }


        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'error' => $validator->errors()

            ], 400);
        }


        $course->title = $request->title;
        $course->categoryID = $request->category;
        $course->levelID = $request->level;
        $course->languaageID = $request->lanuage;
        $course->price = $request->sell_Price;
        $course->cross_price = $request->cross_price;
        $course->description = $request->description;
        $course->save();

        return response()->json([
            'status' => 200,
            'data' => $course,
            'message' => 'Course Updated Successfully',
        ], 200);
    }
}
