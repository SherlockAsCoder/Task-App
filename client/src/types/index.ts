export interface User {
    _id: string;
    name: string;
    email: string;
    role: "user" | "admin";
    createdAt: string;
}

export interface Task {
    _id: string;
    title: string;
    completed: boolean;
    userId: string | User;
    createdAt: string;
    updatedAt: string;
}

export interface JwtPayload {
    id: string;
    role: "user" | "admin";
    iat?: number;
    exp?: number;
}