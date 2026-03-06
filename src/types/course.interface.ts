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

export interface CreateInviteLinkRqDto {
    maxUses: number | null;
    expiresDays: number
}

export const emptyCreateInviteLink: CreateInviteLinkRqDto = {
    maxUses: 30,
    expiresDays: 30,
}

export interface InviteLinkRsDto {
    token: string;
    inviteLink: string;
    expiresAt: Date | null;
    usesCount: number;
    maxUses: number | null;
}

export const emptyInviteLink: InviteLinkRsDto = {
    token: '',
    inviteLink: '',
    expiresAt: null,
    usesCount: 0,
    maxUses: null,
}


export const emptyCourse: ICourse = {
    id: '',
    title: '',
    description: '',
    imageUrl: ''
}