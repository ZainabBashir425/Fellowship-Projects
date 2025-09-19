export interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  avatar: string;
  favorite?: boolean;
}

export const initialUsers: User[] = [
  {
    id: 1,
    name: "Ali",
    role: "Developer",
    email: "ali@gmail.com",
    avatar: "https://i.pravatar.cc/150?img=1",
    favorite: false,
  },
  {
    id: 2,
    name: "Amna",
    role: "Designer",
    email: "amna@gmail.com",
    avatar: "https://i.pravatar.cc/150?img=2",
    favorite: false,
  },
];
