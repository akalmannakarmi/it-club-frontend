import api from "./axios";

export const login = async (data: {
  username: string;
  password: string;
}) => {
  const res = await api.post("login/", data);
  return res.data;
};

export const getMe = async () => {
  const res = await api.get("users/me/");
  return res.data;
};

export const getUserById = async (id: number) => {
  const res = await api.get(`users/${id}/`);
  return res.data;
};

