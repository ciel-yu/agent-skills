export interface UserRecord {
  id: string;
  email: string;
  active: boolean;
}

export async function findActiveUser(
  users: ReadonlyArray<UserRecord>,
  id: string
): Promise<UserRecord | undefined> {
  return users.find((u) => u.id === id && u.active);
}
