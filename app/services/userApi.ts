import { User, UsersResponse } from "@/app/types/usersTypes"

const BASE_URL = "https://dummyjson.com/users"

export async function getUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}?limit=50`)

  if (!res.ok) {
    throw new Error("Failed to fetch users")
  }

  const data: UsersResponse = await res.json()
  return data.users
}

export async function getUserById(id: string) {
  const res = await fetch(`https://dummyjson.com/users/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }

  return res.json();
}