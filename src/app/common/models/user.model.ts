export interface UserModel{
    accessToken: string|null,
    userId: number|null,
    firstName: string | null,
    lastName: string|null,
    role: string|null,
    expiresAt: number | null
}