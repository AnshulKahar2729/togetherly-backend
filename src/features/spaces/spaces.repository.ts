import { eq } from "drizzle-orm";
import { db } from "../../db/client";
import { NewSpace, Space, spaces } from "../../db/schema";

export const spacesRepository = {
  async getById(id: string): Promise<Space | null> {
    const result = await db.select().from(spaces).where(eq(spaces.id, id)).limit(1);
    return result[0] ?? null;
  },

  async getByInviteCode(inviteCode: string): Promise<Space | null> {
    const result = await db
      .select()
      .from(spaces)
      .where(eq(spaces.inviteCode, inviteCode.toUpperCase()))
      .limit(1);
    return result[0] ?? null;
  },

  async create(payload: NewSpace): Promise<Space> {
    const result = await db.insert(spaces).values(payload).returning();
    const space = result[0];
    if (!space) throw new Error("Failed to create space");
    return space;
  },

  async setPartner(spaceId: string, partnerId: string): Promise<Space | null> {
    const result = await db
      .update(spaces)
      .set({ partnerId })
      .where(eq(spaces.id, spaceId))
      .returning();
    return result[0] ?? null;
  },
};
