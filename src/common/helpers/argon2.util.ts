import { hash, verify, type Options } from '@node-rs/argon2';

const argonOptions: Options = {
  algorithm: 2, // Argon2id
  memoryCost: 2 ** 16, // 64 MB
  timeCost: 3, // Number of iterations
  parallelism: 1, // Number of parallel threads (based on CPU cores)
};

export const argon2Util = {
  hash: async (plainText: string): Promise<string> => {
    return hash(plainText, argonOptions);
  },
  verify: async (hash: string, plainText: string): Promise<boolean> => {
    return verify(hash, plainText, argonOptions);
  },
};
