import { useNavigate } from "react-router-dom";
import { removeToken } from "../utils/auth";
import { logout as apiLogout } from "../services/auth.service";

export const useLogout = () => {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await apiLogout();
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      removeToken();
      navigate("/");
    }
  };

  return logout;
};