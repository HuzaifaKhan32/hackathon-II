export interface User {
  id: string; // Assuming UUID from backend, so string representation
  email: string;
  name?: string;
  picture?: string;
  // Add other user fields as needed, but avoid sensitive ones like hashed_password
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string; // ISO string
  user_id: string; // UUID of the user who owns the task
}
