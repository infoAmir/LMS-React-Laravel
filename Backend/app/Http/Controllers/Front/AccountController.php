<?php

namespace App\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;


class AccountController extends Controller
{
    public function Register(Request $request)
    {
        $validation = Validator::make($request->all(), [
            'name' => 'required|min:4',
            'email' => 'required|email|unique:users',
            'password' => 'required'

        ]);

        if ($validation->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validation->errors(),
            ], 400);
        }

        $user = new User();
        $user->name = $request->name;
        $user->email = $request->email;
        $user->password = Hash::make($request->password);

        $user->save();
        return response()->json([
            'status' => 200,
            'message' => 'User Registered Successfully',
        ], 200);
    }

    public function authenticate(Request $request)
    {
        $validation = Validator::make($request->all(), [

            'email' => 'required|email',
            'password' => 'required'

        ]);


        if ($validation->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validation->errors(),
            ], 400);
        }


        if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            $user = User::find(Auth::user()->id);
            $token = $user->createToken('token')->plainTextToken;

            return response()->json([
                'status' => 200,
                'token' => $token,
                "message" => 'Login Successfuly',
                'name' => $user->name,
                'id' => Auth::user()->id,
            ], 200);
        } else {
            return response()->json([
                'status' => 401,
                'message' => "Password Or email is incorrect",
            ], 401);
        }
    }
}
