export type UserRole = 'student' | 'admin';

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    college: string;
    createdAt: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    user?: Omit<User, 'password'>;
}
