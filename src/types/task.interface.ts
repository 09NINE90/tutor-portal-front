export interface TaskByPageDto {
    totalPages: number;
    totalElements: number;
    currentPage: number;
    pageSize: number;
    tasks: TaskDto[];
}

export interface TaskWithAccess {
    permissions: string[];
    task: TaskDto;
    submissions: TaskSubmission[];
}

export interface TaskDto {
    id: string;
    title: string;
    body: string;
    type: 'ANNOUNCEMENT' | 'ASSIGNMENT_TEXT' | 'ASSIGNMENT_WITH_FILES';
    typeRu: string;
    createdAt: Date;
    dueAt?: Date;
    maxScore?: number;
    requiresGrading: boolean;
    files?: FileDto[];
}

export interface FileDto {
    id: string;
    fileName: string;
    s3Key: string;
    fileUrl: string;
}

export interface CreateTaskRqDto {
    title: string;
    content: string;
    type: TaskType;
    dueAt?: string;
    maxScore: number | null;
    requiresGrading: boolean;
}

export interface TaskSubmission {
    id: string;
    studentId: string;
    submittedAt: Date;
    status: 'SUBMITTED' | 'GRADED' | 'RETURNED' | 'LATE';
    statusLabel: string;
    textAnswer?: string;
    grade?: number;
    gradedAt?: Date;
    gradedBy?: string;
    feedback?: string;
    files?: FileDto[];
    student: StudentProfile
}

export interface StudentProfile {
    email: string;
    firstName: string;
    lastName: string;
    avatarUrl: string;
}

export type TaskType = 'ANNOUNCEMENT' | 'ASSIGNMENT_TEXT' | 'ASSIGNMENT_WITH_FILES';

export interface TaskAnswer {
    taskId: string;
    textAnswer: string;
}

export const emptyTaskAnswer: TaskAnswer = {
    taskId: '',
    textAnswer: '',
}

export const emptyCreateTaskRqDto: CreateTaskRqDto = {
    title: '',
    content: '',
    type: 'ANNOUNCEMENT',
    dueAt: undefined,
    maxScore: 0,
    requiresGrading: false,
};


export const emptyTaskWithAccess: TaskWithAccess = {
    permissions: [],
    task: {
        id: '',
        title: '',
        body: '',
        type: 'ANNOUNCEMENT',
        typeRu: '',
        createdAt: new Date(),
        dueAt: undefined,
        maxScore: undefined,
        requiresGrading: false,
        files: undefined
    },
    submissions: []
};
