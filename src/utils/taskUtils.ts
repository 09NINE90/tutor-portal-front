import type {TaskDto} from "@/types/task.interface";

export const isNumberValid = (currentNumber?: number): boolean => {
    return currentNumber !== undefined && currentNumber !== null && currentNumber > 0;
};

export const isTask = (task: TaskDto): boolean => {
    return task.type === 'ASSIGNMENT_TEXT';
}

export const isTest = (task: TaskDto): boolean => {
    return task.type === 'ASSIGNMENT_TEST';
}