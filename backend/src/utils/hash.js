import bycrpt from "bcrypt";

const SALT_ROUNDS = 10;

export const Hashpassword = async (password) => {
  return await bycrpt.hash(password, SALT_ROUNDS);
};

export const Comparepassword = async (password, hashpassword) => {
  return await bycrpt.compare(password, hashpassword);
};
