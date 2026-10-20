<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
class Authcontroller extends Controller
{
    public function login(Request $request) {
            $request->validate(['email'=>'required|email','password'=>'required']);
            if (!Auth::attempt($request->only('email','password'))) {
            return response()->json(['message'=>'Identifiants incorrects'], 401);
            }
            $token = $request->user()->createToken('api-token')->plainTextToken;
            return response()->json(['token' => $token]);
            }

    public function register(Request $request) {
            $request->validate([
            'name' => 'required',
            'email' => 'required',        
            'password' => 'required',
            ]);
            $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' =>$request->password,
            ]);
            $token = $user->createToken('api-token')->plainTextToken;
            return response()->json(['token' => $token], 201);
            }

    public function logout(Request $request) {
            $request->user()->currentAccessToken()->delete();
            return response()->json(['message' => 'Deconnecte']);
}
}
