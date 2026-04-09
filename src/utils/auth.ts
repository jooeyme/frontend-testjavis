export const isAuthenticated = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};
export const setLoginSession = (name?: string) => {
  localStorage.setItem("isLoggedIn", "true");
  if (name) localStorage.setItem("userName", name);
};
export const getUserName = () => {
  return localStorage.getItem("userName") || "";
};
export const removeToken = () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userName");
};