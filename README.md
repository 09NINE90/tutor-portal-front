# Teacher Portal — Frontend (Tutor Portal Front)

React-приложение для платформы Teacher Portal, построенное на **Next.js 16 (App Router)**.
Обеспечивает пользовательский интерфейс для аутентификации, управления курсами,
создания и прохождения заданий/тестов, просмотра профилей.

---

- [Быстрый старт](#быстрый-старт)
- [Технологии](#технологии)
- [Структура проекта](#структура-проекта)
- [Маршруты (Routing)](#маршруты-routing)
- [API-интеграции](#api-интеграции)
- [Аутентификация](#аутентификация)
- [Управление состоянием](#управление-состоянием)
- [Кастомные хуки](#кастомные-хуки)
- [UI-компоненты](#ui-компоненты)
- [Типы данных](#типы-данных)
- [Утилиты](#утилиты)
- [Тема оформления](#тема-оформления)
- [Docker](#docker)
- [PWA](#pwa)
- [Аналитика](#аналитика)

---

## Быстрый старт

**Требования:** Node.js 20+, запущенные бэкенд-сервисы (auth, courses, tasks)

1. Скопируйте `template.env` → `.env` и укажите URL сервисов
2. `npm install`
3. `npm run dev` — dev-сервер на `http://localhost:3000`

---

## Технологии

| Категория | Технологии |
|---|---|
| **Фреймворк** | Next.js 16 (App Router) + React 19 |
| **Язык** | TypeScript 5 |
| **UI** | MUI (Material UI) v7 + MUI X Date Pickers v8 |
| **Стили** | Tailwind CSS v4 (подключён) + MUI `sx` prop (основной) |
| **HTTP-клиент** | Axios 1.13 |
| **Стилизация** | Emotion (CSS-in-JS, через MUI) |
| **Уведомления** | react-hot-toast |
| **Дата** | date-fns v4 |
| **Дебаунс** | use-debounce |
| **Эффекты** | react-snowfall (новогодняя анимация) |
| **Сборка** | Next.js standalone output (`output: 'standalone'`) |
| **Шрифты** | Montserrat (300–800, latin + cyrillic) |

---

## Структура проекта

```
tutor-portal-front/
├── src/
│   ├── app/                                 # Next.js App Router
│   │   ├── config.ts                        # URL API-сервисов и константы
│   │   ├── error.tsx                        # Глобальный Error Boundary
│   │   ├── not-found.tsx                    # Страница 404
│   │   ├── layout.tsx                       # Корневой layout (ThemeRegistry, токен-логика)
│   │   ├── api/                             # API-клиенты
│   │   │   ├── apiClient.ts                 # Axios-инстансы для 6 сервисов
│   │   │   └── apiFactory.ts                # Фабрика API-функций
│   │   ├── (main)/                          # Route group: лендинг (без AppLayout)
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx                     # Лендинг с CTA
│   │   ├── (auth)/                          # Route group: аутентификация
│   │   │   └── auth/
│   │   │       ├── login/
│   │   │       │   ├── layout.tsx
│   │   │       │   └── page.tsx             # Форма входа
│   │   │       ├── register/
│   │   │       │   ├── layout.tsx
│   │   │       │   └── page.tsx             # Форма регистрации
│   │   │       ├── callback/
│   │   │       │   └── page.tsx             # OAuth2 callback handler
│   │   │       └── components/
│   │   │           ├── AuthCallbackClient.tsx
│   │   │           ├── AuthContainer.tsx
│   │   │           └── OauthButton.tsx
│   │   ├── (app)/                           # Route group: основное приложение (AppLayout)
│   │   │   ├── layout.tsx                   # AppLayout (навбар, футер, мобильная панель)
│   │   │   ├── courses/                     # /courses — список курсов
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── components/
│   │   │   │       ├── courseCard.tsx
│   │   │   │       ├── courseCardSkeleton.tsx
│   │   │   │       ├── courseGridSkeleton.tsx
│   │   │   │       ├── createCourseCard.tsx
│   │   │   │       ├── createCourseModalContent.tsx
│   │   │   │       ├── emptyCourses.tsx
│   │   │   │       ├── modalCourse.tsx
│   │   │   │       └── SortFilterCourses.tsx
│   │   │   ├── profile/                     # /profile — профиль пользователя
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── components/
│   │   │   │       ├── AvatarUpload.tsx
│   │   │   │       ├── AvatarConfirmDialog.tsx
│   │   │   │       └── ProfileLoading.tsx
│   │   │   └── course/[courseId]/           # /course/:id — детальный курс
│   │   │       ├── page.tsx                 # Главная страница курса
│   │   │       ├── components/
│   │   │       │   ├── modals/
│   │   │       │   │   ├── AddUserModal.tsx
│   │   │       │   │   └── AddUserModalContent.tsx
│   │   │       │   ├── skeletons/
│   │   │       │   │   ├── CourseMembersSkeleton.tsx
│   │   │       │   │   └── CoursePageSkeleton.tsx
│   │   │       │   ├── CourseMembersList.tsx
│   │   │       │   ├── CourseTasksList.tsx
│   │   │       │   ├── CourseTitleBlock.tsx
│   │   │       │   ├── FileUploadArea.tsx
│   │   │       │   ├── InviteLinkSection.tsx
│   │   │       │   ├── MemberRow.tsx
│   │   │       │   ├── PageByStatus.tsx
│   │   │       │   └── PostCard.tsx
│   │   │       ├── create-task/             # /course/:id/create-task
│   │   │       │   ├── page.tsx
│   │   │       │   ├── hooks/
│   │   │       │   │   └── useCreateTask.ts
│   │   │       │   └── components/
│   │   │       │       ├── AnswerOptionsList.tsx
│   │   │       │       ├── BasicTaskForm.tsx
│   │   │       │       ├── FileUploadSection.tsx
│   │   │       │       ├── QuestionTypeSelector.tsx
│   │   │       │       ├── TaskTypeSelector.tsx
│   │   │       │       └── TestTaskForm.tsx
│   │   │       ├── task/[taskId]/           # /course/:courseId/task/:taskId
│   │   │       │   ├── page.tsx
│   │   │       │   └── components/
│   │   │       │       ├── skeletons/
│   │   │       │       │   └── TaskPageSkeleton.tsx
│   │   │       │       ├── submissions/
│   │   │       │       │   ├── SubmissionGrade.tsx
│   │   │       │       │   ├── SubmissionGrading.tsx
│   │   │       │       │   ├── Submissions.tsx
│   │   │       │       │   └── SubmissionStudent.tsx
│   │   │       │       ├── DueAtText.tsx
│   │   │       │       ├── MaxScoreText.tsx
│   │   │       │       ├── QuestionResult.tsx
│   │   │       │       └── TestAnswers.tsx
│   │   │       └── test/[testId]/           # /course/:courseId/test/:testId
│   │   │           ├── page.tsx             # Прохождение теста
│   │   │           ├── hooks/
│   │   │           │   └── useTestPassing.ts
│   │   │           ├── components/
│   │   │           │   ├── MultipleChoiceQuestion.tsx
│   │   │           │   ├── OpenQuestion.tsx
│   │   │           │   ├── QuestionHeader.tsx
│   │   │           │   └── SingleChoiceQuestion.tsx
│   │   │           ├── result/              # Результаты теста
│   │   │           │   ├── page.tsx
│   │   │           │   └── skeleton/
│   │   │           │       └── TestResultSkeleton.tsx
│   │   │           └── skeleton/
│   │   │               └── TestSkeleton.tsx
│   │   └── (group)/                         # Route group: invite (без AppLayout)
│   │       └── course/[courseId]/invite/
│   │           └── page.tsx                 # Вступление по ссылке
│   │
│   ├── components/                          # Общие компоненты
│   │   ├── Modal.tsx                        # MUI Modal-обёртка
│   │   ├── PageContainer.tsx                # Обёртка страниц с кнопкой «Назад»
│   │   ├── ThemeRegistry/
│   │   │   ├── EmotionCache.tsx             # Emotion Cache + ThemeContext
│   │   │   └── ThemeRegistry.tsx            # MUI ThemeProvider
│   │   ├── icons/                           # Кастомные SVG-иконки
│   │   │   ├── ArrowLeftIcon.tsx
│   │   │   ├── FunnelIcon.tsx
│   │   │   ├── LayoutIcon.tsx
│   │   │   ├── LogoIcon.tsx
│   │   │   ├── MoonIcon.tsx
│   │   │   ├── SignOutIcon.tsx
│   │   │   ├── SunIcon.tsx
│   │   │   └── UsersIcon.tsx
│   │   ├── layouts/
│   │   │   ├── AppLayout.tsx                # Верхний AppBar + Footer + мобильная панель
│   │   │   └── MobileNavBar.tsx             # Фиксированная нижняя навигация
│   │   ├── routes/
│   │   │   └── navItems.ts                  # Массив навигационных элементов
│   │   └── utils/
│   │       ├── AvatarSkeleton.tsx
│   │       ├── ConfirmForm.tsx              # Модалка подтверждения
│   │       ├── CustomSlider.tsx
│   │       ├── FileButton.tsx               # Кнопка-ссылка для скачивания
│   │       ├── Footer.tsx
│   │       ├── infoChip.tsx
│   │       ├── PasswordField.tsx            # Поле пароля с toggle видимости
│   │       ├── RenderAvatar.tsx             # Аватар с fallback skeleton
│   │       ├── ScoreField.tsx               # Числовое поле баллов с суффиксом
│   │       └── YandexMetricaProvider.tsx
│   │
│   ├── theme/
│   │   ├── theme.ts                         # Light тема (изумруд + золото)
│   │   └── darkTheme.ts                     # Dark тема (нефрит + золото)
│   │
│   ├── types/                               # TypeScript интерфейсы
│   │   ├── apiError.interface.ts
│   │   ├── course.interface.ts
│   │   ├── post.interface.ts
│   │   └── task.interface.ts
│   │
│   └── utils/                               # Утилиты
│       ├── colorsByVariable.ts
│       ├── dateTimeUtils.ts
│       ├── normalizeApiError.ts
│       ├── taskUtils.ts
│       ├── textUtils.ts
│       ├── truncateText.ts
│       └── yandexMetrika.ts
│
├── public/                                  # Статические файлы
│   ├── favicon.ico
│   ├── manifest.json                        # PWA манифест
│   └── *.svg / *.png                        # Иконки и ассеты
│
├── package.json
├── next.config.ts                           # Standalone output, MUI оптимизация
├── tsconfig.json                            # Path aliases: @/*, @theme/*
├── postcss.config.mjs                       # Tailwind v4 плагин
├── Dockerfile                               # Multi-stage build
├── .env                                     # Переменные окружения
└── template.env                             # Шаблон для localhost
```

---

## Маршруты (Routing)

Используются **Route Groups** Next.js App Router для изоляции layout-ов:

| Route Group | Назначение | Layout |
|---|---|---|
| `(main)` | Лендинг | Без AppLayout |
| `(auth)` | Аутентификация | Без AppLayout |
| `(app)` | Основное приложение | С AppLayout (навбар, футер, мобильная панель) |
| `(group)` | Invite-страница курса | Без AppLayout (для неавторизованных) |

### Все маршруты

| Маршрут | Описание |
|---|---|
| `/` | Лендинг с призывом к действию |
| `/auth/login` | Форма входа (логин/пароль) |
| `/auth/register` | Форма регистрации |
| `/auth/callback` | OAuth2 callback handler (Google/Яндекс) |
| `/courses` | Список курсов пользователя (дашборд) с пагинацией |
| `/profile` | Профиль пользователя (редактирование, аватар) |
| `/course/[courseId]` | Детальная страница курса (задания, участники, посты) |
| `/course/[courseId]/create-task` | Создание задания/теста |
| `/course/[courseId]/task/[taskId]` | Просмотр задания + сдачи студентов |
| `/course/[courseId]/test/[testId]` | Прохождение теста |
| `/course/[courseId]/test/[testId]/result` | Результаты теста |
| `/course/[courseId]/invite` | Вступление в курс по invite-ссылке |
| `*` | Страница не найдена (custom 404) |

---

## API-интеграции

### Клиенты (`api/apiClient.ts`)

Создаются 6 axios-инстансов через фабрику `createApiClient`, каждый с автоматическим
добавлением `Authorization: Bearer <token>` и interceptor'ом для refresh токена.

| API-клиент | Base URL | Сервис |
|---|---|---|
| `usersApi` | `http://localhost:8081/api/user` | tutor-auth-backend |
| `coursesApi` | `http://localhost:8082/api/courses` | tutor-courses-backend |
| `courseApi` | `http://localhost:8082/api/course` | tutor-courses-backend |
| `tasksApi` | `http://localhost:8085/api/tasks` | tutor-tasks-backend |
| `taskApi` | `http://localhost:8085/api/task` | tutor-tasks-backend |
| `taskSubmissionApi` | `http://localhost:8085/api/submission` | tutor-tasks-backend |

### Все вызываемые эндпоинты

#### Auth (tutor-auth-backend)

| Метод | Endpoint | Назначение |
|---|---|---|
| `POST` | `/api/auth/login` | Вход по логину/паролю |
| `POST` | `/api/auth/register` | Регистрация |
| `POST` | `/api/auth/logout` | Выход |
| `POST` | `/api/auth/refresh` | Обновление access token |
| Redirect | `/oauth2/authorization/yandex` | OAuth2 Яндекс |
| Redirect | `/oauth2/authorization/google` | OAuth2 Google |

#### User (tutor-auth-backend)

| Метод | Endpoint | Назначение |
|---|---|---|
| `GET` | `/api/user/profile` | Получить свой профиль |
| `PUT` | `/api/user/profile` | Обновить ФИО |
| `POST` | `/api/user/upload-avatar` | Загрузить аватар |
| `GET` | `/api/user/{courseId}/search?query=` | Поиск по ФИО для приглашения |

#### Courses (tutor-courses-backend)

| Метод | Endpoint | Назначение |
|---|---|---|
| `GET` | `/api/courses/dashboard` | Дашборд курсов (пагинация, сортировка) |
| `POST` | `/api/courses/{courseId}/join` | Вступление в курс по invite-токену |
| `GET` | `/api/courses/{courseId}/invite-links` | Получить invite-ссылку |
| `POST` | `/api/courses/{courseId}/invite-links` | Создать invite-ссылку |

#### Course (tutor-courses-backend)

| Метод | Endpoint | Назначение |
|---|---|---|
| `GET` | `/api/course/{id}` | Детали курса + статус enrolment |
| `PUT` | `/api/course/{id}` | Обновить lastView timestamp |
| `POST` | `/api/course/create` | Создать курс (multipart) |
| `GET` | `/api/course/{id}/members` | Участники курса |
| `POST` | `/api/course/{id}/invite` | Пригласить пользователя |
| `POST` | `/api/course/{id}/invite/confirm` | Подтвердить приглашение |

#### Tasks (tutor-tasks-backend)

| Метод | Endpoint | Назначение |
|---|---|---|
| `GET` | `/api/tasks/{courseId}` | Список заданий курса (пагинация) |
| `GET` | `/api/task/course/{courseId}/tasks/{taskId}` | Детальная страница задания |
| `POST` | `/api/task/{courseId}` | Создать задание |
| `POST` | `/api/task/{taskId}/files` | Загрузить файлы к заданию |

#### Submissions (tutor-tasks-backend)

| Метод | Endpoint | Назначение |
|---|---|---|
| `POST` | `/api/submission/courses/{courseId}/tasks/{taskId}` | Сдать ответ (multipart) |
| `POST` | `/api/submission/{submissionId}/grade` | Оценить задание |

#### Tests (tutor-tasks-backend)

| Метод | Endpoint | Назначение |
|---|---|---|
| `GET` | `/api/tasks/tests/{testId}` | Получить тест для прохождения |
| `POST` | `/api/tasks/tests/{testId}/submit` | Отправить тест на проверку |
| `GET` | `/api/tasks/tests/{testId}/result` | Результаты прохождения |

---

## Аутентификация

### Хранение токенов

- **localStorage**, ключ `authData` — JSON: `{ accessToken: string, permissions: string[] }`
- Refresh токен хранится в httpOnly cookie (устанавливается бэкендом при OAuth2)

### Поток

```
1. Login/Register
   POST /api/auth/login (или /register)
   → { accessToken, permissions }
   → localStorage.setItem('authData', JSON.stringify(data))

2. OAuth2
   Redirect → /oauth2/authorization/{google|yandex}
   → Callback: /auth/callback?token=...&permissions=...
   → AuthCallbackClient парсит URL и сохраняет в localStorage

3. Каждый API-запрос
   → Axios interceptor читает authData из localStorage
   → Добавляет Authorization: Bearer <accessToken>

4. Token refresh (при 401)
   → Перехват 401 ответа
   → POST /api/auth/refresh (refresh токен в cookie)
   → Повтор оригинального запроса с новым токеном
   → Если refresh не удался → deleteAuthData() + redirect /auth/login

5. Logout
   → POST /api/auth/logout
   → deleteAuthData() + redirect /auth/login
```

### Permissions (RBAC на клиенте)

| Permission | Описание |
|---|---|
| `COURSE_CREATE` | Создание курсов |
| `COURSE_INVITE_SEND` | Приглашение в курс |
| `COURSE_READ_ENROLLED` | Приглашённый пользователь |
| `TASK_CREATE` | Создание заданий |
| `TASK_SUBMIT` | Сдача заданий |
| `TASK_GRADE` | Оценка заданий/тестов |
| `TASK_SUBMISSION_VIEW_ALL` | Просмотр всех сдач |
| `TASK_SUBMISSION_VIEW_OWN` | Просмотр своей сдачи |
| `USER_UPDATE_OWN` | Редактирование своего профиля |

---

## Управление состоянием

**Нет Redux, React Query, Zustand.** Используется:

| Механизм | Где |
|---|---|
| `useState` / `useEffect` / `useCallback` | Все компоненты |
| Кастомные хуки | `useCreateTask`, `useTestPassing` |
| localStorage | Auth data, тема, redirect path |
| Context API | `ThemeContext` (тема + toggleTheme) |

> **Примечание:** `@reduxjs/toolkit` и `redux-persist` установлены в `package.json`,
> но **не используются** в коде (вероятно, остаток от первоначальных планов).

---

## Кастомные хуки

| Хук | Расположение | Назначение |
|---|---|---|
| `useCreateTask` | `course/[courseId]/create-task/hooks/` | Управление формой создания задания: выбор типа, заполнение контента, тестовые вопросы/ответы, загрузка файлов, отправка |
| `useTestPassing` | `course/[courseId]/test/[testId]/hooks/` | Управление прохождением теста: загрузка вопросов, хранение ответов, навигация, отправка на проверку |
| `useThemeCustom` | `components/ThemeRegistry/EmotionCache.tsx` | Доступ к текущей теме (light/dark) и функция `toggleTheme` |

---

## UI-компоненты

### Layouts

| Компонент | Назначение |
|---|---|
| `AppLayout` | Верхний AppBar (логотип, навигация, переключатель темы, logout). HideOnScroll при скролле. Footer. Мобильная панель для экранов < md. |
| `MobileNavBar` | Фиксированная нижняя навигация (BottomNavigation) — «Курсы» и «Профиль» |
| `PageContainer` | Обёртка страниц с кнопкой «Назад» и заголовком |

### Общие

| Компонент | Назначение |
|---|---|
| `Modal` | MUI Modal-обёртка с заголовком, кастомными размерами, backdrop |
| `CircularWave` | SVG-анимация трёх концентрических волн (фон страницы логина) |
| `ConfirmForm` | Модальное окно подтверждения действия |

### Utils-компоненты

| Компонент | Назначение |
|---|---|
| `PasswordField` | TextField пароля с toggle видимости (глазик) |
| `RenderAvatar` | Аватар пользователя с fallback skeleton при загрузке |
| `AvatarSkeleton` | Skeleton-заглушка для аватара |
| `FileButton` | Кнопка-ссылка для скачивания файла |
| `Footer` | Футер с копирайтом |
| `InfoChip` | Информационный Chip |
| `CustomSlider` | MUI Slider |
| `ScoreField` | Числовое поле для баллов с суффиксом «балл(а)» |
| `YandexMetricaProvider` | Трекинг переходов через Яндекс.Метрику |

### Иконки (кастомные SVG)

`ArrowLeftIcon`, `FunnelIcon`, `LayoutIcon`, `LogoIcon`, `MoonIcon`, `SignOutIcon`, `SunIcon`, `UsersIcon`

---

## Типы данных

### `types/apiError.interface.ts`

```typescript
ApiError: {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  fieldErrors?: Record<string, string[]>;
}
```

### `types/course.interface.ts`

- `ICourse` — курс (id, title, description, imageUrl, enrollmentStatus)
- `ICoursePage` — курс + статус пользователя
- `IDashboardCoursesResponse` — пагинированный ответ дашборда
- `ICourseMembers` — участник курса (userId, email, firstName, lastName, avatarUrl, status, isMe)
- `CreateInviteLinkRqDto` — запрос invite-ссылки (maxUses, expiresDays)
- `InviteLinkRsDto` — invite-ссылка (token, inviteLink, expiresAt, usesCount, maxUses)
- `EnrollmentStatus` — статус участника

### `types/task.interface.ts`

- `TaskDto` — задание (id, title, body, type, dueAt, maxScore, requiresGrading, files)
- `TaskByPageDto` — пагинированный список заданий
- `TaskPageData` — задание + своя сдача + результаты тестов
- `CreateTaskRqDto` — создание задания/теста (title, type, dueAt, questions[], answers[])
- `TaskSubmission` — сдача задания (id, studentId, textAnswer, grade, feedback, files, student)
- `StudentProfile` — профиль студента (email, firstName, lastName, avatarUrl)
- `FileDto` — файл (id, fileName, s3Key, fileUrl — presigned URL)
- `TestForPassingDto` — тест для прохождения (вопросы без правильных ответов)
- `TestResultRsDto` — результат теста (totalScore, maxScore, percentage, questionResults)
- `QuestionForPassingDto` — вопрос для прохождения (без isCorrect)
- `QuestionResultDto` — детальный результат по вопросу
- `AnswerStatus` — статус ответа: CURRENT, PARTIAL, INCORRECT, UNKNOWN
- `TaskType` — тип задания: announcement, assignmentText, assignmentTest
- `TestQuestion` / `QuestionType` — вопрос и тип (open, single, multiple)
- `UserAnswer` — ответ пользователя на вопрос теста

---

## Утилиты

| Утилита | Назначение |
|---|---|
| `normalizeApiError.ts` | Унифицированный обработчик ошибок из axios response → извлекает `message` и `fieldErrors` |
| `dateTimeUtils.ts` | `toLocaleDate`, `toLocaleDateTime`, `formatUTCDateTime`, `formatDueAtUTC`, `formatDividerDate`, `isSameDay` |
| `textUtils.ts` | Русские склонения: `getPointByValue` (1 балл / 2 балла / 5 баллов), `getFileByValue`, `isLongText` |
| `truncateText.ts` | `truncateText` (по символам), `truncateTextByWords` (по словам) |
| `taskUtils.ts` | `isTask`, `isTest`, `isNumberValid` — проверки типов заданий и валидности чисел |
| `colorsByVariable.ts` | `getTestAnswerColorByStatus` — цвета для статусов ответов теста |
| `yandexMetrika.ts` | `sendYandexMetrica` — отправка целей в Яндекс.Метрику |

---

## Тема оформления

| Параметр | Light | Dark |
|---|---|---|
| **Primary** | `#0F6B4A` (изумруд) | `#3CB37A` (нефрит) |
| **Secondary** | `#E9B741` (золото) | `#F0C45A` (золото) |
| **Шрифт** | Montserrat (300–800, latin + cyrillic) | — |

Переключение темы через `ThemeContext` → `toggleTheme()`, сохранение в `localStorage` (ключ `themeMode`).

---

## Docker

Multi-stage build:

```dockerfile
# builder
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# runner
FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build -t tutor-portal-front .
docker run -p 3000:3000 tutor-portal-front
```

---

## PWA

Приложение поддерживает PWA через `public/manifest.json`:

```json
{
  "short_name": "RAZUMoff",
  "name": "RAZUMoff Teacher Portal",
  "display": "standalone",
  "theme_color": "#1E2A24",
  "background_color": "#1E2A24",
  "icons": [
    { "src": "icon-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "icon-512x512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

---

## Аналитика

**Яндекс.Метрика** (ID: `106686064`)

- Включены: `webvisor`, `clickmap`, `accurateTrackBounce`, `trackLinks`
- Трекинг через `YandexMetricaProvider` с debounce 300ms
- Используется `react-yandex-metrika` для React-интеграции

---

## Скрипты

```bash
npm run dev           # Dev-сервер с Turbopack (http://localhost:3000)
npm run build         # Продакшн-сборка
npm start             # Запуск продакшн-сервера
npm run docker:build  # Alias для сборки (next build)
```
