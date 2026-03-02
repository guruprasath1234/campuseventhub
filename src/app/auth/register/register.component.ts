import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../models/user.model';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './register.component.html',
    styleUrl: './register.component.css'
})
export class RegisterComponent {
    registerForm: FormGroup;
    errorMessage = '';
    successMessage = '';
    isLoading = false;
    selectedRole: UserRole = 'student';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        if (this.authService.isLoggedIn()) {
            const role = this.authService.getRole();
            this.router.navigate([`/dashboard/${role}`]);
        }

        this.registerForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            college: ['', [Validators.required]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', [Validators.required]]
        }, { validators: this.passwordMatchValidator });
    }

    passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
        const password = group.get('password')?.value;
        const confirm = group.get('confirmPassword')?.value;
        return password === confirm ? null : { passwordMismatch: true };
    }

    selectRole(role: UserRole): void {
        this.selectedRole = role;
    }

    onSubmit(): void {
        if (this.registerForm.invalid) {
            this.registerForm.markAllAsTouched();
            return;
        }

        this.isLoading = true;
        this.errorMessage = '';
        this.successMessage = '';

        const { name, email, password, college } = this.registerForm.value;
        const result = this.authService.register(name, email, password, this.selectedRole, college);

        setTimeout(() => {
            this.isLoading = false;
            if (result.success) {
                this.successMessage = 'Account created successfully! Redirecting to login…';
                setTimeout(() => this.router.navigate(['/login']), 1500);
            } else {
                this.errorMessage = result.message;
            }
        }, 600);
    }

    get f() {
        return this.registerForm.controls;
    }
}
