import { eq, or } from "drizzle-orm";
import { db } from "../../db/client";
import { NewUser, User, spaces, users } from "../../db/schema";

export type UserWithSpace = User & { spaceId: string | null };

async function attachSpaceId(user: User): Promise<UserWithSpace> {
  const space = await db
    .select({ id: spaces.id })
    .from(spaces)
    .where(or(eq(spaces.ownerId, user.id), eq(spaces.partnerId, user.id)))
    .limit(1);
  return { ...user, spaceId: space[0]?.id ?? null };
}

export const usersRepository = {
  async getById(id: string): Promise<UserWithSpace | null> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    if (!result[0]) return null;
    return attachSpaceId(result[0]);
  },

  async create(payload: NewUser): Promise<UserWithSpace> {
    const result = await db.insert(users).values(payload).returning();
    const user = result[0];
    if (!user) throw new Error("Failed to create user");
    return { ...user, spaceId: null };
  },

  async update(id: string, payload: Partial<Pick<User, "name" | "gender" | "avatarSeed">>): Promise<UserWithSpace | null> {
    const result = await db
      .update(users)
      .set({ ...payload, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    if (!result[0]) return null;
    return attachSpaceId(result[0]);
  },
};
