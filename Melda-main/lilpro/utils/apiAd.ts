git commit -m "Initial commit"import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/dairy";

const getToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem("token");
  } catch (err) {
    console.log("Token error:", err);
    return null;
  }
};

const api = async <T>(
  url: string,
  method: string = "GET",
  body?: any
): Promise<T> => {
  try {
    const token = await getToken();

    const headers: any = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(BASE_URL + url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    // 🧠 Handle non-JSON (like DELETE 204)
    const text = await res.text();
    const data = text ? JSON.parse(text) : {};

    if (!res.ok) {
      throw new Error(data?.message || "API error");
    }

    return data as T;

  } catch (error: any) {
    console.log("API ERROR:", error.message);

    // Optional: global handling (logout etc.)
    throw error;
  }
};

export default api;