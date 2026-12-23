export const apiURL = import.meta.env.VITE_API_URL;
const userinfo = localStorage.getItem("UserInfoSet");
export const token = userinfo ? JSON.parse(userinfo).token : null;
