export interface ApiError {
    timestamp: Date,
    status: number,
    error: string,
    message: string,
    path: string,
    fieldErrors?: Record<string, string[]>;
}
