import { headers } from "next/headers";

export async function getRequestUserId() {
  const headerStore = await headers();
  return headerStore.get("x-user-id");
}

export async function getRequestRole() {
  const headerStore = await headers();
  return headerStore.get("x-user-role") ?? "user";
}

export async function requireAdmin() {
  const role = await getRequestRole();
  if (role !== "admin") {
    throw new Error("Forbidden");
  }
}
