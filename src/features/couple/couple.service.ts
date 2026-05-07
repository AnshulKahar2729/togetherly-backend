import { eq, or } from "drizzle-orm";
import { db } from "../../db/client";
import { spaces, users } from "../../db/schema";
import { AppError, HttpStatus } from "../../errors/app-error";

export type CoupleUserSummary = {
  id: string;
  name: string;
  gender: "woman" | "man";
  avatarSeed: string;
};

export type CoupleSummaryResult = {
  self: CoupleUserSummary;
  partner: CoupleUserSummary | null;
  hasPartner: boolean;
};

export const coupleService = {
  async getSummary(userId: string): Promise<CoupleSummaryResult> {
    const selfRows = await db.select().from(users).where(eq(users.id, userId)).limit(1);
    const self = selfRows[0];
    if (!self) throw new AppError("User not found", HttpStatus.NOT_FOUND);

    const spaceRows = await db
      .select()
      .from(spaces)
      .where(or(eq(spaces.ownerId, userId), eq(spaces.partnerId, userId)))
      .limit(1);
    const space = spaceRows[0];

    if (!space) {
      return { self, partner: null, hasPartner: false };
    }

    const partnerId = space.ownerId === userId ? space.partnerId : space.ownerId;
    if (!partnerId) {
      return { self, partner: null, hasPartner: false };
    }

    const partnerRows = await db.select().from(users).where(eq(users.id, partnerId)).limit(1);
    const partner = partnerRows[0] ?? null;

    return {
      self,
      partner,
      hasPartner: partner !== null,
    };
  },
};
