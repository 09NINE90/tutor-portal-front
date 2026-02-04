import {createApiClient, setAccessToken} from './apiFactory';
import {
    AUTH_API_BASE,
    COURSE_API_BASE,
    COURSES_API_BASE,
    TASK_API_BASE, TASK_SUBMISSION_API_BASE,
    TASKS_API_BASE,
    USER_API_BASE
} from '@/app/config';
import axios from "axios";

export const coursesApi = createApiClient(COURSES_API_BASE);
export const courseApi = createApiClient(COURSE_API_BASE);
export const tasksApi = createApiClient(TASKS_API_BASE);
export const taskApi = createApiClient(TASK_API_BASE);
export const taskSubmissionApi = createApiClient(TASK_SUBMISSION_API_BASE);
export const usersApi = createApiClient(USER_API_BASE);


export async function logoutUser() {
    const resp = await axios.post(
        `${AUTH_API_BASE}/logout`,
        {},
        {withCredentials: true}
    );
    if (resp.status === 204) {
        setAccessToken(null);
        return true
    }
    return false;
}
