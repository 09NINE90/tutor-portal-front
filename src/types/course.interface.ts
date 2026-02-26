export type EnrollmentStatus =
    | 'INVITED'
    | 'DROPPED'
    | 'BLOCKED'
    | 'ACTIVE'
    | 'SUSPENDED'
    | 'NO_ACCESS';

export interface ICoursePage {
    permissions: string[];
    status: EnrollmentStatus | null;
    course: ICourse;
}

export interface ICourse {
    id: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
}

export interface IDashboardCoursesResponse {
    totalPages: number;
    totalElements: number;
    currentPage: number;
    pageSize: number;
    permissions: string[];
    courses: ICourse[];
}

export interface ICourseMembers {
    userId: string;
    isMe: boolean;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    avatarUrl: string | null;
    enrollmentStatus: string;
    statusLabel: string;
}

export const emptyCourse: ICourse = {
    id: '',
    title: '',
    description: '',
    imageUrl: ''
}