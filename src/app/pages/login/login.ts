import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { authActions } from './state/auth-action';
import { request } from '../../shared/services/auth-service';
import { authFeature } from './state/auth-feature';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  template: `<div
    class="bg-pink-50 min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8"
  >
    <div class="sm:mx-auto sm:w-full sm:max-w-md">
      <h2 class="mt-6 text-3xl font-extrabold text-slate-900">Welcome Back</h2>
      <p class="text-xl font-extrabold text-slate-600">Please enter your credentials to log in.</p>
    </div>
    <div>
      <p>@if (errors()) {
        {{errors()}}}
      </p>
    </div>
    <div class="mt-8 border-l-8 rounded-4xl border-pink-500 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <form class="space-y-6" [formGroup]="loginForm">
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Email address</label>
            <div class="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                formControlName="email"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                placeholder="you@example.com"
              />
              @if (loginForm.get('email')?.touched && loginForm.get('email')?.invalid) {
                <p class="mt-2 text-sm text-red-600">A valid email is required.</p>
              }
            </div>
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
            <div class="mt-1">
              <input
                id="password"
                name="password"
                type="password"
                formControlName="phone"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                placeholder="••••••••"
              />
              @if (loginForm.get('phone')?.touched && loginForm.get('phone')?.invalid) {
                <p class="mt-2 text-sm text-red-600">Password is required.</p>
              }
            </div>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                class="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
              />
              <label for="remember-me" class="ml-2 block text-sm text-gray-900">
                Remember me
              </label>
            </div>
            <div class="text-sm">
              <a href="#" class="font-medium text-pink-600 hover:text-pink-500">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <button
              (click)="onLogin()"
              type="button"
              class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Sign in
            </button>
          </div>
        </form>

        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500"> New here? </span>
            </div>
          </div>
          <div class="mt-6 text-center">
            <a routerLink="/register" class="font-medium cursor-pointer text-pink-600 hover:text-pink-500">
              Create a new account
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>`,
  imports: [ReactiveFormsModule, RouterLink],
})
export class Login {

  private readonly store = inject(Store)
  protected readonly fb = inject(FormBuilder);
  protected readonly errors = this.store.selectSignal(authFeature.selectErrorMessage);
  protected readonly token = this.store.selectSignal(authFeature.selectUser);


  loginForm = this.fb.group({
    email: ['',[Validators.required, Validators.email]],
    phone: ['',[Validators.required]],
  });

  onLogin() {
    if(this.loginForm.valid){
      const value = this.loginForm.value
      this.store.dispatch(authActions.login({request:value as request}));
      
    }else{
      console.log('Invalid request');
    }    
  }

}
