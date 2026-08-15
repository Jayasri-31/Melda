// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useRouter } from "expo-router";
// import { Feather } from "@expo/vector-icons";

// const BASE_URL =
//   "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/user";

// const COLORS = {
//   bg: "#F0D9B5",
//   primary: "#B77466",
//   primaryDark: "#59332d",
//   text: "#5A4938",
//   subtext: "#8a6f5a",
//   white: "#fff3e6",
//   accent: "#6C63FF",
//   success: "#2e7d32",
//   danger: "#d32f2f",
//   gold: "#C9A227",
// };

// const ProfileScreen = () => {
//   const router = useRouter();

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const [user, setUser] = useState<any>(null);

//   const [editMode, setEditMode] = useState(false);
//   const [passwordMode, setPasswordMode] = useState(false);

//   const [form, setForm] = useState({
//     contact: "",
//   });

//   const [passwordForm, setPasswordForm] = useState({
//     oldPassword: "",
//     newPassword: "",
//   });

//   // ================= FETCH =================
//   const fetchProfile = async () => {
//     try {
//       const token = await AsyncStorage.getItem("token");

//       if (!token) {
//         router.replace("/auth/login");
//         return;
//       }

//       const res = await fetch(`${BASE_URL}/profile`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         Alert.alert("Error", data.message);
//         return;
//       }

//       setUser(data);
//       setForm({ contact: data.contact || "" });

//     } catch (err) {
//       console.log(err);
//       Alert.alert("Error", "Network error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   // ================= UPDATE CONTACT =================
//   const updateProfile = async () => {
//     try {
//       if (form.contact === user.contact) {
//         Alert.alert("No changes", "Nothing to update");
//         return;
//       }

//       setSaving(true);

//       const token = await AsyncStorage.getItem("token");

//       const res = await fetch(`${BASE_URL}/profile`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ contact: form.contact }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         Alert.alert("Error", data.message);
//         return;
//       }

//       Alert.alert("Success", "Contact updated ✔");

//       setEditMode(false);
//       fetchProfile();

//     } catch (err) {
//       console.log(err);
//       Alert.alert("Error", "Network error");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ================= UPDATE PASSWORD =================
//   const updatePassword = async () => {
//   try {
//     if (!passwordForm.oldPassword || !passwordForm.newPassword) {
//       Alert.alert("Error", "Fill all fields");
//       return;
//     }

//     setSaving(true);

//     const token = await AsyncStorage.getItem("token");

//     const res = await fetch(`${BASE_URL}/update-password`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify(passwordForm),
//     });

//     const text = await res.text(); // 👈 get raw response first
//     console.log("RAW RESPONSE:", text);

//     let data;
//     try {
//       data = JSON.parse(text); // 👈 safely parse
//     } catch (e) {
//       throw new Error("Server did not return JSON");
//     }

//     if (!res.ok) {
//       Alert.alert("Error", data.message || "Something went wrong");
//       return;
//     }

//     Alert.alert("Success", "Password updated ✔");

//     setPasswordMode(false);
//     setPasswordForm({ oldPassword: "", newPassword: "" });

//   } catch (err) {
//     console.log("ERROR:", err.message);
//     Alert.alert("Error", err.message || "Network error");
//   } finally {
//     setSaving(false);
//   }
// };

//   // ================= LOGOUT =================
//   const handleLogout = async () => {
//     const token = await AsyncStorage.getItem("token");

//     await fetch(`${BASE_URL}/logout`, {
//       method: "POST",
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     await AsyncStorage.removeItem("token");
//     router.replace("/auth/login");
//   };

//   // ================= UI =================
//   if (loading) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator size="large" color={COLORS.primary} />
//       </View>
//     );
//   }

//   const formattedDob = user?.dob
//     ? new Date(user.dob + "T00:00:00").toDateString()
//     : "Not set";

//   return (
//     <View style={styles.container}>

//       {/* HEADER */}
//       <Feather name="user" size={70} color={COLORS.primaryDark} />
//       <Text style={styles.email}>{user?.email}</Text>

//       {/* ================= PROFILE INFO ================= */}
//       <View style={styles.infoCard}>
//         <Text style={styles.info}>Name: {user?.name || "-"}</Text>
//         <Text style={styles.info}>Gender: {user?.gender || "-"}</Text>
//         <Text style={styles.info}>DOB: {formattedDob}</Text>
//         <Text style={styles.info}>Age: {user?.age ?? "-"}</Text>
//       </View>

//       {/* ================= SETTINGS ================= */}
//       <View style={styles.card}>

//         {/* CONTACT */}
//         <TouchableOpacity
//           style={styles.option}
//           onPress={() => setEditMode(!editMode)}
//         >
//           <Feather name="phone" size={18} color={COLORS.primaryDark} />
//           <Text style={styles.optionText}>Edit Contact</Text>
//         </TouchableOpacity>

//         {editMode && (
//           <View style={styles.expandBox}>
//             <TextInput
//               style={styles.input}
//               value={form.contact}
//               onChangeText={(t) => setForm({ contact: t })}
//             />

//             <TouchableOpacity style={styles.button} onPress={updateProfile}>
//               <Text style={styles.buttonText}>
//                 {saving ? "Saving..." : "Save Contact"}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         )}

//         {/* PASSWORD */}
//         <TouchableOpacity
//           style={styles.option}
//           onPress={() => setPasswordMode(!passwordMode)}
//         >
//           <Feather name="lock" size={18} color={COLORS.primaryDark} />
//           <Text style={styles.optionText}>Update Password</Text>
//         </TouchableOpacity>

//         {passwordMode && (
//           <View style={styles.expandBox}>

//             <TextInput
//               placeholder="Old Password"
//               secureTextEntry
//               style={styles.input}
//               onChangeText={(t) =>
//                 setPasswordForm({ ...passwordForm, oldPassword: t })
//               }
//             />

//             <TextInput
//               placeholder="New Password"
//               secureTextEntry
//               style={styles.input}
//               onChangeText={(t) =>
//                 setPasswordForm({ ...passwordForm, newPassword: t })
//               }
//             />

//             <TouchableOpacity
//               style={styles.accentButton}
//               onPress={updatePassword}
//             >
//               <Text style={styles.buttonText}>
//                 {saving ? "Updating..." : "Save Password"}
//               </Text>
//             </TouchableOpacity>

//           </View>
//         )}

//         {/* PREMIUM */}
//         {user?.isPremium ? (
//           <View style={styles.option}>
//             <Feather name="star" size={18} color="#B8860B" />
//             <Text style={styles.optionText}>
//               Premium till {user?.premiumExpiry}
//             </Text>
//           </View>
//         ) : (
//           <TouchableOpacity
//             style={styles.option}
//             onPress={() => router.push("/premium")}
//           >
//             <Feather name="star" size={18} color="#B8860B" />
//             <Text style={styles.optionText}>Get Premium</Text>
//           </TouchableOpacity>
//         )}

//         {/* LOGOUT */}
//         <TouchableOpacity style={styles.logout} onPress={handleLogout}>
//           <Feather name="log-out" size={18} color="#fff" />
//           <Text style={styles.logoutText}>Logout</Text>
//         </TouchableOpacity>

//       </View>

//     </View>
//   );
// };
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.bg,
//     alignItems: "center",
//     padding: 20,
//   },

//   email: {
//     marginTop: 10,
//     fontWeight: "700",
//     color: COLORS.primaryDark,
//   },

//   role: {
//     color: COLORS.subtext,
//     marginBottom: 10,
//   },

//   infoCard: {
//     width: "100%",
//     backgroundColor: COLORS.white,
//     padding: 12,
//     borderRadius: 12,
//     marginTop: 10,
//   },

//   info: {
//     color: COLORS.text,
//     marginBottom: 5,
//   },

//   card: {
//     width: "100%",
//     backgroundColor: COLORS.white,
//     borderRadius: 16,
//     marginTop: 20,
//     paddingVertical: 10,
//   },

//   option: {
//     flexDirection: "row",
//     gap: 12,
//     padding: 14,
//     borderBottomWidth: 1,
//     borderBottomColor: "#f0d9b5",
//     alignItems: "center",
//   },

//   optionText: {
//     color: COLORS.primaryDark,
//     fontWeight: "600",
//   },

//   expandBox: {
//     padding: 12,
//     backgroundColor: "#fff7ec",
//   },

//   input: {
//     backgroundColor: "#fff",
//     borderWidth: 1,
//     borderColor: COLORS.primary,
//     borderRadius: 10,
//     padding: 10,
//     marginBottom: 10,
//   },

//   button: {
//     backgroundColor: COLORS.primary,
//     padding: 12,
//     borderRadius: 10,
//     alignItems: "center",
//   },

//   accentButton: {
//     backgroundColor: COLORS.accent,
//     padding: 12,
//     borderRadius: 10,
//     alignItems: "center",
//   },

//   buttonText: {
//     color: "#fff",
//     fontWeight: "700",
//   },

//   logout: {
//     flexDirection: "row",
//     backgroundColor: COLORS.danger,
//     padding: 14,
//     margin: 10,
//     borderRadius: 12,
//     justifyContent: "center",
//     gap: 8,
//   },

//   logoutText: {
//     color: "#fff",
//     fontWeight: "800",
//   },

//   loader: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });

// export default ProfileScreen;
//////////////
////////////

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/user";

//  https://aleisha-undemonstrational-maryalice.ngrok-free.dev -> http://localhost:5500

const COLORS = {
  bg: "#F0D9B5",
  primary: "#B77466",
  primaryDark: "#59332d",
  text: "#5A4938",
  subtext: "#8a6f5a",
  white: "#fff3e6",
  accent: "#6C63FF",
  danger: "#d32f2f",
};

const CURRENCIES = [
  { label: "🇮🇳 INR - Indian Rupee", value: "INR" },
  { label: "🇺🇸 USD - US Dollar", value: "USD" },
  { label: "🇪🇺 EUR - Euro", value: "EUR" },
  { label: "🇬🇧 GBP - British Pound", value: "GBP" },
  { label: "🇦🇪 AED - UAE Dirham", value: "AED" },
  { label: "🇸🇬 SGD - Singapore Dollar", value: "SGD" },
  { label: "🇦🇺 AUD - Australian Dollar", value: "AUD" },
];

const ProfileScreen = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [user, setUser] = useState<any>(null);

  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);
  const [currencyMode, setCurrencyMode] = useState(false);

  const [form, setForm] = useState({
    contact: "",
    currency: "INR",
  });

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
  });

  // ================= FETCH PROFILE =================
  const fetchProfile = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      if (!token) {
        router.replace("/auth/login");
        return;
      }

      const res = await fetch(`${BASE_URL}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message);
        return;
      }

      setUser(data);

      setForm({
        contact: data.contact || "",
        currency: data.currency || "INR",
      });
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // ================= UPDATE PROFILE =================
  const updateProfile = async () => {
    try {
      setSaving(true);

      const token = await AsyncStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          contact: form.contact,
          currency: form.currency,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message);
        return;
      }

      Alert.alert("Success", "Profile updated ✔");

      setEditMode(false);
      setCurrencyMode(false);

      fetchProfile();
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Network error");
    } finally {
      setSaving(false);
    }
  };

  // ================= PASSWORD UPDATE =================
  const updatePassword = async () => {
    try {
      if (!passwordForm.oldPassword || !passwordForm.newPassword) {
        Alert.alert("Error", "Fill all fields");
        return;
      }

      setSaving(true);

      const token = await AsyncStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/update-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(passwordForm),
      });

      const text = await res.text();

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid server response");
      }

      if (!res.ok) {
        Alert.alert("Error", data.message);
        return;
      }

      Alert.alert("Success", "Password updated ✔");

      setPasswordMode(false);
      setPasswordForm({ oldPassword: "", newPassword: "" });
    } catch (err: any) {
      console.log(err);
      Alert.alert("Error", err.message || "Network error");
    } finally {
      setSaving(false);
    }
  };

  // ================= LOGOUT =================
  const handleLogout = async () => {
    const token = await AsyncStorage.getItem("token");

    await fetch(`${BASE_URL}/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    await AsyncStorage.removeItem("token");
    router.replace("/auth/login");
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const formattedDob = user?.dob
    ? new Date(user.dob + "T00:00:00").toDateString()
    : "Not set";

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Feather name="user" size={70} color={COLORS.primaryDark} />
      <Text style={styles.email}>{user?.email}</Text>

      {/* PROFILE INFO */}
      <View style={styles.infoCard}>
        <Text style={styles.info}>Name: {user?.name || "-"}</Text>
        <Text style={styles.info}>Gender: {user?.gender || "-"}</Text>
        <Text style={styles.info}>DOB: {formattedDob}</Text>
        <Text style={styles.info}>Age: {user?.age ?? "-"}</Text>
        <Text style={styles.info}>
          Currency: {user?.currency || "INR"}
        </Text>
      </View>

      {/* SETTINGS CARD */}
      <View style={styles.card}>
        {/* CONTACT */}
        <TouchableOpacity
          style={styles.option}
          onPress={() => setEditMode(!editMode)}
        >
          <Feather name="phone" size={18} color={COLORS.primaryDark} />
          <Text style={styles.optionText}>Edit Contact</Text>
        </TouchableOpacity>

        {editMode && (
          <View style={styles.expandBox}>
            <TextInput
              style={styles.input}
              value={form.contact}
              onChangeText={(t) => setForm({ ...form, contact: t })}
            />
          </View>
        )}

        {/* PASSWORD */}
        <TouchableOpacity
          style={styles.option}
          onPress={() => setPasswordMode(!passwordMode)}
        >
          <Feather name="lock" size={18} color={COLORS.primaryDark} />
          <Text style={styles.optionText}>Update Password</Text>
        </TouchableOpacity>

        {passwordMode && (
          <View style={styles.expandBox}>
            <TextInput
              placeholder="Old Password"
              secureTextEntry
              style={styles.input}
              onChangeText={(t) =>
                setPasswordForm({ ...passwordForm, oldPassword: t })
              }
            />

            <TextInput
              placeholder="New Password"
              secureTextEntry
              style={styles.input}
              onChangeText={(t) =>
                setPasswordForm({ ...passwordForm, newPassword: t })
              }
            />
          </View>
        )}

        {/* CURRENCY PICKER */}
        <TouchableOpacity
          style={styles.option}
          onPress={() => setCurrencyMode(!currencyMode)}
        >
          <Feather name="globe" size={18} color={COLORS.primaryDark} />
          <Text style={styles.optionText}>Edit Currency</Text>
        </TouchableOpacity>

        {currencyMode && (
          <View style={styles.expandBox}>
            <Text style={styles.label}>Select Currency</Text>

            <View style={styles.pickerBox}>
              <Picker
                selectedValue={form.currency}
                onValueChange={(value) =>
                  setForm({ ...form, currency: value })
                }
              >
                {CURRENCIES.map((c) => (
                  <Picker.Item
                    key={c.value}
                    label={c.label}
                    value={c.value}
                  />
                ))}
              </Picker>
            </View>
          </View>
        )}

        {/* SAVE BUTTON */}
        {(editMode || passwordMode || currencyMode) && (
          <TouchableOpacity style={styles.button} onPress={updateProfile}>
            <Text style={styles.buttonText}>
              {saving ? "Saving..." : "Save Changes"}
            </Text>
          </TouchableOpacity>
        )}

        {passwordMode && (
          <TouchableOpacity
            style={styles.accentButton}
            onPress={updatePassword}
          >
            <Text style={styles.buttonText}>
              {saving ? "Updating..." : "Save Password"}
            </Text>
          </TouchableOpacity>
        )}

        {/* PREMIUM (UNCHANGED LOGIC PRESERVED) */}
        {/* {user?.isPremium ? (
          <View style={styles.option}>
            <Feather name="star" size={18} color="#B8860B" />
            <Text style={styles.optionText}>
              Premium till {user?.premiumExpiry}
            </Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.option}
            onPress={() => router.push("/premium")}
          >
            <Feather name="star" size={18} color="#B8860B" />
            <Text style={styles.optionText}>Get Premium</Text>
          </TouchableOpacity>
        )} */}

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logout} onPress={handleLogout}>
          <Feather name="log-out" size={18} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    padding: 20,
  },

  email: {
    marginTop: 10,
    fontWeight: "700",
    color: COLORS.primaryDark,
  },

  infoCard: {
    width: "100%",
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
  },

  info: {
    color: COLORS.text,
    marginBottom: 5,
    fontSize: 14,
  },

  card: {
    width: "100%",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginTop: 20,
    paddingVertical: 10,
    elevation: 2,
  },

  option: {
    flexDirection: "row",
    gap: 12,
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f0d9b5",
    alignItems: "center",
  },

  optionText: {
    color: COLORS.primaryDark,
    fontWeight: "600",
    fontSize: 14,
  },

  expandBox: {
    padding: 12,
    backgroundColor: "#fff7ec",
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    color: COLORS.text,
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 12,
    marginTop: 10,
  },

  accentButton: {
    backgroundColor: COLORS.accent,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 12,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },

  logout: {
    flexDirection: "row",
    backgroundColor: COLORS.danger,
    padding: 14,
    margin: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "800",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // ✅ NEW STYLES FOR CURRENCY PICKER
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
    color: COLORS.text,
  },

  pickerBox: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    overflow: "hidden",
  },
});