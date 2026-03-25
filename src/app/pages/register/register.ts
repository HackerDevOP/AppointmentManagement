import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { registerAction } from './state/register-action';
import { IUser } from '../../models/models';
import { registerFeatute } from './state/register-feature';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-register',
  template: `<div
    class="bg-pink-50 min-h-screen flex justify-center items-center py-12 sm:px-6 lg:px-8"
  >
    <div class="sm:mx-auto sm:w-full sm:max-w-md ">
      <h2 class="mt-6 text-3xl font-extrabold text-slate-900">Create your account</h2>
      <p class="text-xl font-extrabold text-slate-600">Please fill in your information to get started.</p>
    </div>

    <div class="mt-8 border-l-8 rounded-4xl border-pink-500 sm:mx-auto sm:w-full sm:max-w-md ">
      <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <form class="space-y-6" [formGroup]="registerForm">
          <div>
            <label for="fullName" class="block text-sm font-medium text-gray-700">Full Name</label>
            <div class="mt-1">
              <input
                id="fullName"
                name="fullName"
                type="text"
                formControlName="fullName"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <div>
                @if (registerForm.touched || registerForm.dirty && registerForm.invalid) {
                    @if (registerForm.get('fullName')?.errors?.['required']) {
                        <p class="mt-2 text-sm text-red-600">Full Name is required.</p>
                    }
                    @if (registerForm.get('fullName')?.errors?.['minlength']) {
                        <p class="mt-2 text-sm text-red-600">Full Name must be at least 3 characters long.</p>
                    }}                
              </div>
            </div>
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Email address</label>
            <div class="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autocomplete="email"
                formControlName="email"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <div>
                @if (registerForm.touched || registerForm.dirty && registerForm.invalid) {
                    @if (registerForm.get('email')?.errors?.['required']) {
                        <p class="mt-2 text-sm text-red-600">Email is required.</p>
                    }
                    @if (registerForm.get('email')?.errors?.['email']) {
                        <p class="mt-2 text-sm text-red-600">Email must be a valid email address.</p>
                    }}                
              </div>
            </div>
          </div>

          <div>
            <label for="phone" class="block text-sm font-medium text-gray-700">Phone Number</label>
            <div class="mt-1">
              <input
                id="phone"
                name="phone"
                type="tel"
                formControlName="phone"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <div>
                @if (registerForm.touched || registerForm.dirty && registerForm.invalid) {
                    @if (registerForm.get('phone')?.errors?.['required']) {
                        <p class="mt-2 text-sm text-red-600">Phone Number is required.</p>
                    }
                    @if (registerForm.get('phone')?.errors?.['minlength']) {
                        <p class="mt-2 text-sm text-red-600">Phone Number must be at least 10 digits long.</p>
                    }
                    @if (registerForm.get('phone')?.errors?.['pattern']) {
                        <p class="mt-2 text-sm text-red-600">Phone Number must be a valid phone number.</p>
                    }}                
              </div>
            </div>
          </div>

          <div>
            <label for="role" class="block text-sm font-medium text-gray-700">Role</label>
            <div class="mt-1">
              <select
                id="role"
                name="role"
                formControlName="role"
                class="block w-full pl-3 pr-10 py-2 text-base border rounded-md bg-slate-50 text-gray-900 shadow-sm border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option class="text-pink-500" selected disabled >---select role---</option>
                <option value="client">Client</option>
                <option value="provider">Provider</option>
              </select>
              <div>
                @if (registerForm.touched || registerForm.dirty && registerForm.invalid) {
                    @if (registerForm.get('role')?.errors?.['required']) {
                        <p class="mt-2 text-sm text-red-600">Role is required.</p>
                    }}                
              </div>
            </div>
          </div>

          <div class=" grid items-center grid-cols-2 gap-5">
            <button
              (click)="submit()"
              type="button"
              class="w-full col-span-2 flex justify-center py-2 cursor-pointer px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Register
            </button>
            <button
            routerLink="/login"
              type="button"
              class="w-full flex col-span-2 justify-center py-2 cursor-pointer px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
            >
              Already have an account? <span class="font-bold ml-1">Login</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>`,
  imports: [ReactiveFormsModule, RouterLink],
})
export class Register implements OnInit {

  protected readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);
  protected readonly users = this.store.selectSignal(registerFeatute.selectUsers)

  registerForm = this.fb.group({
    id: [],
    fullName: ['',[Validators.required, Validators.minLength(3)]],
    email: ['',[Validators.required, Validators.email]],
    phone: ['',[Validators.required, Validators.minLength(10), Validators.pattern('^[0-9]{10,15}$')]],
    role: ['',[Validators.required]],
  });

  submit() {
    if (this.registerForm.valid) {
      const value = this.registerForm.value;
      this.store.dispatch(registerAction.addRegister({register: value as IUser}));
      console.log(value);
    }else{
        console.log('Form is invalid');
    }
  }

    ngOnInit(): void {
    this.store.dispatch(registerAction.loadRegister())
  }
}