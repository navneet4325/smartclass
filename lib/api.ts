import {
  adminDashboard,
  classesPageData,
  facultyDashboard,
  profileData,
  reportsPageData,
  studentDashboard,
  studentsPageData
} from "@/lib/mock-data";
import type { AppRole } from "@/stores/ui-store";

async function simulateRequest<T>(data: T, delay = 700): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, delay));
  return JSON.parse(JSON.stringify(data)) as T;
}

export const api = {
  getStudentDashboard: () => simulateRequest(studentDashboard, 850),
  getFacultyDashboard: () => simulateRequest(facultyDashboard, 900),
  getAdminDashboard: () => simulateRequest(adminDashboard, 950),
  getClassesPage: () => simulateRequest(classesPageData, 700),
  getStudentsPage: () => simulateRequest(studentsPageData, 820),
  getReportsPage: () => simulateRequest(reportsPageData, 760),
  getProfilePage: (role: AppRole) => simulateRequest(profileData[role], 650)
};

