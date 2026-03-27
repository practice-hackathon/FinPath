import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "users.json");

export interface User {
  id: number;
  email: string;
  password: string;
  createdAt: string;
  onboarding?: {
    age: string;
    income: string;
    goal: string;
    level: string;
  };
}

export function readUsers(): User[] {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
      fs.writeFileSync(DB_PATH, "[]");
      return [];
    }
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeUsers(users: User[]): void {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
}

export function findUserByEmail(email: string): User | undefined {
  return readUsers().find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
}
