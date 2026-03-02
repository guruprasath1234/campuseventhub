import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

export function roleGuard(expectedRole: UserRole): CanActivateFn {
    return () => {
        const authService = inject(AuthService);
        const router = inject(Router);

        const role = authService.getRole();

        if (role === expectedRole) {
            return true;
        }

        // Redirect to appropriate dashboard or login
        if (role === 'student') {
            router.navigate(['/dashboard/student']);
        } else if (role === 'admin') {
            router.navigate(['/dashboard/admin']);
        } else {
            router.navigate(['/login']);
        }

        return false;
    };
}
