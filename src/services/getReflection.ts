import { api } from "./api";

export const getReflection = async () => {
  try {
    const reflection = await api.get("/reflection/reflection-of-day");
    return reflection;
  } catch (error) {
    throw new Error("não foi possível coletar a reflexão");
  }
};
