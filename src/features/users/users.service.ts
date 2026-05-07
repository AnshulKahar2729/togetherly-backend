import { usersRepository, UserWithSpace } from "./users.repository";

type CreateUserInput = {
  name: string;
  gender: "woman" | "man";
  avatarSeed: string;
};

type UpdateUserInput = Partial<CreateUserInput>;

export const usersService = {
  async getById(id: string): Promise<UserWithSpace | null> {
    return usersRepository.getById(id);
  },

  async createUser(input: CreateUserInput): Promise<UserWithSpace> {
    return usersRepository.create({
      name: input.name.trim(),
      gender: input.gender,
      avatarSeed: input.avatarSeed,
    });
  },

  async updateUser(id: string, input: UpdateUserInput): Promise<UserWithSpace | null> {
    const patch: Parameters<typeof usersRepository.update>[1] = {};
    if (input.name !== undefined) patch.name = input.name.trim();
    if (input.gender !== undefined) patch.gender = input.gender;
    if (input.avatarSeed !== undefined) patch.avatarSeed = input.avatarSeed;
    return usersRepository.update(id, patch);
  },
};
