 export interface IUser {
    id: number;
    name: string;
    email: string;
    password: string;
    role: 'user' | 'organizer';
    created_at: Date;
    updated_at: Date;
}
export interface IUpdateUserPayload {
    name?: string;
    email?: string;
    password?: string;
    role?: 'user' | 'organizer';
}
