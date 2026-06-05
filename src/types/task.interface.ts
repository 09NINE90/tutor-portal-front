export interface TaskByPageDto {
    totalPages: number;
    totalElements: number;
    currentPage: number;
    pageSize: number;
    tasks: TaskDto[];
}

export interface TaskPageData {
    task: TaskDto;
    submissions: TaskSubmission[];
    usersTestResults: TestResultRsDto[];
}

export interface TaskDto {
    id: string;
    testId?: number;
    title: string;
    body: string;
    type: TaskType;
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
    testQuestions?: TestQuestion[] | null;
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

export type TaskType = 'ANNOUNCEMENT' | 'ASSIGNMENT_TEXT' | 'ASSIGNMENT_TEST';

export type QuestionType = 'SINGLE' | 'MULTIPLE' | 'OPEN';

export type AnswerStatus = "CURRENT" | "INCORRECT" | "PARTIAL" | "UNKNOWN";

export type OpenAnswerStatus = "AI_VERIFIED" | "NOT_VERIFIED" | "TUTOR_VERIFIED" | null;

export interface TestQuestion {
    text: string;
    type: QuestionType;
    points: number;
    exampleAnswerStructure: string | null;
    answers: AnswerOption[];
}

export type AnswerOption = {
    id: string;
    text: string;
    isCorrect: boolean;
};

export interface TaskAnswer {
    taskId: string;
    textAnswer: string;
}

export interface TestForPassingDto {
    id: number;
    title: string;
    questions: QuestionForPassingDto[];
}

export interface QuestionForPassingDto {
    id: number;
    text: string;
    type: QuestionType;
    points: number;
    answers: AnswerForPassingDto[];
}

export interface AnswerForPassingDto {
    id: number;
    text: string;
}

export interface UserAnswer {
    questionId: number;
    type: QuestionType;
    answerIds?: number[];
    answerText?: string;    
}


export interface QuestionResultDto {
    id: number;
    questionType: QuestionType;
    questionTitle: string;
    earnedPoints: number;
    maxPoints: number;
    currentAnswer: string;
    selectedAnswer: string;
    answerStatus: AnswerStatus;
    openAnswerStatus: OpenAnswerStatus;
    openAnswerStatusLabel: string;
    feedback: string;
    userAnswerId: number | null;
}

export interface TestResultRsDto {
    totalScore: number;
    userId: string;
    maxScore: number;
    percentage: number;
    student: StudentProfile
    questionResults: QuestionResultDto[];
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


export const emptyTaskPageData: TaskPageData = {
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
    submissions: [],
    usersTestResults: []
};
