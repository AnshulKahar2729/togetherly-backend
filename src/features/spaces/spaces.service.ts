import { AppError, HttpStatus } from "../../errors/app-error";
import { Space } from "../../db/schema";
import { spacesRepository } from "./spaces.repository";

function generateInviteCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join("");
}

export const spacesService = {
  async getById(id: string): Promise<Space | null> {
    return spacesRepository.getById(id);
  },

  async createSpace(userId: string): Promise<Space> {
    let inviteCode: string;
    let attempts = 0;
    do {
      inviteCode = generateInviteCode();
      const existing = await spacesRepository.getByInviteCode(inviteCode);
      if (!existing) break;
      attempts++;
    } while (attempts < 5);

    return spacesRepository.create({ inviteCode, ownerId: userId });
  },

  async joinSpace(userId: string, inviteCode: string): Promise<Space> {
    const space = await spacesRepository.getByInviteCode(inviteCode);
    if (!space) throw new AppError("Invite code not found", HttpStatus.NOT_FOUND);
    if (space.ownerId === userId) throw new AppError("You cannot join your own space", HttpStatus.BAD_REQUEST);
    if (space.partnerId) throw new AppError("This space is already full", HttpStatus.BAD_REQUEST);

    const updated = await spacesRepository.setPartner(space.id, userId);
    if (!updated) throw new AppError("Failed to join space", HttpStatus.INTERNAL_SERVER_ERROR);
    return updated;
  },
};
