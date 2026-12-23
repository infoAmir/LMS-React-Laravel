import { createContext, useState } from "react";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const UserInfo = localStorage.getItem("UserInfoSet");
  const [user, Setuser] = useState(UserInfo);

  const login = (user) => {
    Setuser(user);
  };

  const logout = () => {
    localStorage.removeItem("UserInfoSet");
    Setuser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
