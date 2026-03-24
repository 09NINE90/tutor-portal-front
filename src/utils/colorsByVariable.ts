import type {AnswerStatus} from "@/types/task.interface";

export const getTestAnswerColorByStatus = (status: AnswerStatus): 'default' | 'error' | 'success' | 'warning' => {
    switch (status) {
        case "CURRENT":
            return 'success';
        case "INCORRECT":
            return 'error';
        case "PARTIAL":
            return 'warning';
        case "UNKNOWN":
            return 'default';
    }
}