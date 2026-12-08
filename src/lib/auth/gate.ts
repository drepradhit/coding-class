/** How many lessons of each course are free before login is required. */
export const FREE_LESSONS = 3;

/** True when a lesson at this 0-based index in its course needs login to open. */
export const isLessonGated = (index: number) => index >= FREE_LESSONS;
