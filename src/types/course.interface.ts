export interface ICourse {
    id: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
}

export interface IDashboardCoursesResponse {
    isTutor: boolean;
    courses: ICourse[];
}