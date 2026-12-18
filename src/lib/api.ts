import { Course, Module, User } from "./types";
import { fetchAndParseTimetable } from "./csv-parser";

const MOCK_DELAY = 500;

const TIMETABLE_URL = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/data/specific/timetable_2026-12-18.csv`;

const mock_token = Math.floor(Math.random() * 1000000).toString();

export const api = {
    login: async (username: string): Promise<User> => {
        // Simulating login
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    username,
                    token: mock_token,
                });
            }, MOCK_DELAY);
        });
    },

    getCourses: async (token: string): Promise<Course[]> => {
        // Placeholder: In a real app, we might parse the overview JSONs here.
        // For now, we just return static data or empty.
        return [];
    },

    getModules: async (
        token: string,
        courseIds: string[]
    ): Promise<Module[]> => {
        const allEvents = await fetchAndParseTimetable(TIMETABLE_URL);

        // Group by Module Code to create "Modules"
        const modulesMap = new Map<string, Module>();

        allEvents.forEach((event) => {
            if (!modulesMap.has(event.moduleCode)) {
                modulesMap.set(event.moduleCode, {
                    id: event.moduleCode,
                    name: event.title.split("(")[0].trim(), // Simple heuristic to get name
                    code: event.moduleCode,
                    courseId: "unknown",
                    schedule: [],
                });
            }
            modulesMap.get(event.moduleCode)?.schedule.push(event);
        });

        return Array.from(modulesMap.values());
    },
};
