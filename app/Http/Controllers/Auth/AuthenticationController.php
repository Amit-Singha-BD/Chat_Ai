<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserLoginRequest;
use App\Http\Requests\UserRegistrationRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

class AuthenticationController extends Controller {
    public function loginView(){
        return view('Auth.Pages.Login');
    }

    public function login(UserLoginRequest $request){
        try{
            $credentials = $request->only('email', 'password');
            $remember = $request->boolean('remember');

            if(Auth::attempt($credentials, $remember)){
                $request->session()->regenerate();
                return redirect()->route('chat.index')->with("success", "Login successful.");
                
            }
            return back()->withInput($request->only('email'))
                         ->withErrors(["email" => "The provided credentials do not match our records.",]);
            
        }
        catch(\Throwable $exception){
            Log::error('User login failed.', [
                'email' => $request->email,
                'error' => $exception->getMessage(),
                'file'  => $exception->getFile(),
                'line'  => $exception->getLine(),
            ]);

            return back()->withInput($request->only('email'))
                         ->with("error", "Something went wrong. Please try again.");
        }
    }

    public function registerView(){
        return view('Auth.Pages.Registration');
    }

    public function register(UserRegistrationRequest $request){
        try{
            DB::beginTransaction();
            $validatedData = $request->validated();

            // Hash user password
            $validatedData['password'] = Hash::make($validatedData['password']);
            $user = User::create($validatedData);

            // Automatically login after registration
            Auth::login($user);
            DB::commit();

            return redirect()->route('index')->with("success", "Registration completed successfully.");
        }
        catch(\Throwable $exception){
            DB::rollBack();

            Log::error('User registration failed.', [
                'error' => $exception->getMessage(),
                'file'  => $exception->getFile(),
                'line'  => $exception->getLine(),
            ]);

            return redirect()->back()
                             ->withInput($request->except('password', 'password_confirmation'))
                             ->with('error', 'Something went wrong. Please try again.');
        }
    }

    public function logout(Request $request){
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('chat.index')->with('success', 'You have been logged out successfully.');
    }
}