import { api } from "./api";

export const getStreakControlUser = async () => {
  try {
    const streakUser = await api.post(`/streak/control/user`);
    return streakUser;
  } catch (error) {
    console.error(error);
    throw new Error("não foi possível coletar o streak control do usuário");
  }
};
