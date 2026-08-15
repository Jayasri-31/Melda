import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔐 Save token + role
export const saveAuth = async (token: string, role: string) => {
  await AsyncStorage.setItem("token", token);
  await AsyncStorage.setItem("role", role);
};

// 📥 Get token
export const getToken = async () => {
  return await AsyncStorage.getItem("token");
};

// 📥 Get role
export const getRole = async () => {
  return await AsyncStorage.getItem("role");
};

// 🚪 Logout (clear everything)
export const logout = async () => {
  await AsyncStorage.removeItem("token");
  await AsyncStorage.removeItem("role");
};

///////////////////
////////////////
//////////////////////