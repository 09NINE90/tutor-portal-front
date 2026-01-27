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

export interface ICourseMembers {
    userId: string;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    avatarUrl: string | null;
    enrollmentStatus: string;
    statusLabel: string;
}