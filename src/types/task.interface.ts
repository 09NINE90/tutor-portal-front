export interface TaskDto {
    id: string;
    title: string;
    body: string;
    type: 'ANNOUNCEMENT' | 'ASSIGNMENT_TEXT' | 'ASSIGNMENT_WITH_FILES';
    typeRu: string;
    createdAt: Date;
    dueAt?: Date;
    maxScore?: number;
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
    maxScore: number;
}

export type TaskType = 'ANNOUNCEMENT' | 'ASSIGNMENT_TEXT' | 'ASSIGNMENT_WITH_FILES';
