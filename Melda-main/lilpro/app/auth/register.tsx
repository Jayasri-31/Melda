
// import React, { useMemo, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   StyleSheet,
//   ActivityIndicator,
// } from "react-native";

// import DateTimePicker from "@react-native-community/datetimepicker";
// import { CountryPicker } from "react-native-country-codes-picker";
// import ISO6391 from "iso-639-1";
// import { useRouter } from "expo-router";


// const BASE_URL =
//   "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/user";

// export default function RegisterScreen() {

// const router = useRouter();

//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     contact: "",
//     bio: "",
//   });

//   const [gender, setGender] = useState("male");
//   const [language, setLanguage] = useState("English");

//   const [country, setCountry] = useState(null);
//   const [countryCode, setCountryCode] = useState("+91");
//   const [showCountry, setShowCountry] = useState(false);

//   const [dob, setDob] = useState(new Date());
//   const [showDate, setShowDate] = useState(false);

//   const [showLang, setShowLang] = useState(false);
//   const [langSearch, setLangSearch] = useState("");

//   // 🌍 Languages list
//   const languages = useMemo(() => {
//     return ISO6391.getAllNames().map((name) => ({
//       label: name,
//       value: name,
//     }));
//   }, []);

//   const filteredLanguages = languages.filter((l) =>
//     l.label.toLowerCase().includes(langSearch.toLowerCase())
//   );

//   // -----------------------------
//   // AGE CALCULATION
//   // -----------------------------
//   const getAge = (birthDate: Date) => {
//     const today = new Date();
//     let age = today.getFullYear() - birthDate.getFullYear();
//     const m = today.getMonth() - birthDate.getMonth();
//     if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
//       age--;
//     }
//     return age;
//   };

//   // -----------------------------
//   // MAIN VALIDATION + CONFIRM
//   // -----------------------------
//   const registerUser = () => {
//     if (
//       !form.name ||
//       !form.email ||
//       !form.password ||
//       !form.contact ||
//       !country ||
//       !gender ||
//       !language
//     ) {
//       Alert.alert(
//         "Missing Information",
//         "Please fill every field before continuing."
//       );
//       return;
//     }

//     if (!form.email.includes("@")) {
//       Alert.alert("Invalid Email", "Please enter a valid email.");
//       return;
//     }

//     const age = getAge(dob);

//     if (age < 18) {
//       Alert.alert(
//         "Age Restriction",
//         "You must be at least 18 years old to create an account."
//       );
//       return;
//     }

//     // 🔥 CONFIRMATION BOX
//     Alert.alert(
//       "Confirm Account Creation",
//       "Are you sure? You cannot edit this later.",
//       [
//         { text: "Cancel", style: "cancel" },
//         {
//           text: "Proceed",
//           onPress: () => createAccountAPI(),
//         },
//       ]
//     );
//   };

//   // -----------------------------
//   // API CALL
//   // -----------------------------
//   const createAccountAPI = async () => {
//     try {
//       setLoading(true);

//       const payload = {
//         ...form,
//         gender,
//         language,
//         country: country?.name?.en || "",
//         country_code: countryCode,
//         dob: dob.toISOString().split("T")[0],
//       };

//       const res = await fetch(`${BASE_URL}/register`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         Alert.alert("Error", data.message || "Registration failed");
//         return;
//       }

//    Alert.alert(
//   "Success 🎉",
//   data.message || "Account created successfully",
//   [
//     {
//       text: "Go to Login",
//       onPress: () => {
//         router.replace("/auth/login");
//       },
//     },
//   ]
// );
//     } catch (err) {
//       Alert.alert("Network Error", "Please try again later.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <ScrollView
//       style={styles.container}
//       contentContainerStyle={{ paddingBottom: 40 }}
//       keyboardShouldPersistTaps="handled"
//     >
//       <Text style={styles.title}>Create Account</Text>

//       <Text style={styles.warning}>
//         ⚠️ Fill all details carefully. You cannot edit later.
//       </Text>

//       {/* NAME */}
//       <TextInput
//         style={styles.input}
//         placeholder="Full Name"
//         value={form.name}
//         onChangeText={(v) => setForm({ ...form, name: v })}
//       />

//       {/* EMAIL */}
//       <TextInput
//         style={styles.input}
//         placeholder="Email"
//         value={form.email}
//         onChangeText={(v) => setForm({ ...form, email: v })}
//       />

//       {/* PASSWORD */}
//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         secureTextEntry
//         value={form.password}
//         onChangeText={(v) => setForm({ ...form, password: v })}
//       />

//       {/* COUNTRY */}
//       <TouchableOpacity
//         style={styles.card}
//         onPress={() => setShowCountry(true)}
//       >
//         <Text style={styles.cardText}>
//           🌍 {country ? country.name.en : "Select Country"}
//         </Text>
//       </TouchableOpacity>

//       <CountryPicker
//         show={showCountry}
//         pickerButtonOnPress={(item) => {
//           setCountry(item);
//           setCountryCode("+" + item.dial_code);
//           setShowCountry(false);
//         }}
//       />

//       {/* PHONE */}
//       <View style={styles.row}>
//         <Text style={styles.code}>{countryCode}</Text>
//         <TextInput
//           style={styles.phone}
//           placeholder="Phone number"
//           keyboardType="numeric"
//           value={form.contact}
//           onChangeText={(v) => setForm({ ...form, contact: v })}
//         />
//       </View>

//       {/* GENDER */}
//       <Text style={styles.label}>Gender</Text>
//       <View style={styles.chipRow}>
//         {["male", "female", "other"].map((g) => (
//           <TouchableOpacity
//             key={g}
//             style={[styles.chip, gender === g && styles.chipActive]}
//             onPress={() => setGender(g)}
//           >
//             <Text style={gender === g ? styles.chipTextActive : styles.chipText}>
//               {g}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* LANGUAGE */}
//       <Text style={styles.label}>Language</Text>

//       <TouchableOpacity style={styles.card} onPress={() => setShowLang(true)}>
//         <Text style={styles.cardText}>🌐 {language}</Text>
//       </TouchableOpacity>

//       {showLang && (
//         <View style={styles.modal}>
//           <View style={styles.modalBox}>
//             <TextInput
//               placeholder="Search language..."
//               value={langSearch}
//               onChangeText={setLangSearch}
//               style={styles.search}
//             />

//             <ScrollView>
//               {filteredLanguages.map((item) => (
//                 <TouchableOpacity
//                   key={item.value}
//                   style={styles.option}
//                   onPress={() => {
//                     setLanguage(item.value);
//                     setShowLang(false);
//                     setLangSearch("");
//                   }}
//                 >
//                   <Text style={styles.optionText}>{item.label}</Text>
//                 </TouchableOpacity>
//               ))}
//             </ScrollView>

//             <TouchableOpacity
//               style={styles.closeBtn}
//               onPress={() => setShowLang(false)}
//             >
//               <Text style={{ color: "#fff" }}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       )}

//       {/* DOB */}
//       <TouchableOpacity style={styles.card} onPress={() => setShowDate(true)}>
//         <Text style={styles.cardText}>📅 {dob.toDateString()}</Text>
//       </TouchableOpacity>

//       {showDate && (
//   <DateTimePicker
//     value={dob}
//     mode="date"
//     display="calendar"
//     onChange={(event, selectedDate) => {
//       if (event.type === "set" && selectedDate) {
//         setDob(selectedDate);
//       }
//       setShowDate(false);
//     }}
//   />
// )}

//       {/* BUTTON */}
//       <TouchableOpacity
//         style={styles.button}
//         onPress={registerUser}
//         disabled={loading}
//       >
//         {loading ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.buttonText}>Create Account</Text>
//         )}
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F0D9B5",
//     padding: 20,
//   },

//   title: {
//     fontSize: 28,
//     fontWeight: "800",
//     textAlign: "center",
//     marginBottom: 10,
//     color: "#5A4938",
//   },

//   warning: {
//     color: "#8B0000",
//     fontWeight: "600",
//     marginBottom: 15,
//     textAlign: "center",
//   },

//   input: {
//     backgroundColor: "#fff3e6",
//     borderRadius: 12,
//     paddingHorizontal: 14,
//     height: 50,
//     marginBottom: 12,
//   },

//   card: {
//     backgroundColor: "#fff3e6",
//     padding: 14,
//     borderRadius: 12,
//     marginBottom: 12,
//   },

//   cardText: {
//     color: "#5A4938",
//     fontWeight: "600",
//   },

//   row: {
//     flexDirection: "row",
//     marginBottom: 12,
//   },

//   code: {
//     padding: 12,
//     backgroundColor: "#fff3e6",
//     borderRadius: 12,
//     marginRight: 10,
//     fontWeight: "700",
//   },

//   phone: {
//     flex: 1,
//     backgroundColor: "#fff3e6",
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     height: 50,
//   },

//   label: {
//     marginBottom: 8,
//     fontWeight: "700",
//     color: "#5A4938",
//   },

//   chipRow: {
//     flexDirection: "row",
//     gap: 10,
//     marginBottom: 15,
//   },

//   chip: {
//     padding: 10,
//     borderRadius: 20,
//     backgroundColor: "#fff3e6",
//   },

//   chipActive: {
//     backgroundColor: "#B77466",
//   },

//   chipText: {
//     color: "#5A4938",
//   },

//   chipTextActive: {
//     color: "#fff",
//   },

//   button: {
//     backgroundColor: "#B77466",
//     padding: 15,
//     borderRadius: 12,
//     alignItems: "center",
//   },

//   buttonText: {
//     color: "#fff",
//     fontWeight: "700",
//   },

//   modal: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     justifyContent: "center",
//     padding: 20,
//   },

//   modalBox: {
//     backgroundColor: "#fff3e6",
//     borderRadius: 15,
//     maxHeight: 400,
//     padding: 15,
//   },

//   search: {
//     backgroundColor: "#fff",
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     height: 45,
//     marginBottom: 10,
//   },

//   option: {
//     padding: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: "#eee",
//   },

//   optionText: {
//     color: "#5A4938",
//   },

//   closeBtn: {
//     marginTop: 10,
//     backgroundColor: "#B77466",
//     padding: 10,
//     borderRadius: 10,
//     alignItems: "center",
//   },
// });



import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";
import { CountryPicker } from "react-native-country-codes-picker";
import ISO6391 from "iso-639-1";
import { useRouter } from "expo-router";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/user";

export default function RegisterScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    bio: "",
  });

  const [gender, setGender] = useState("male");
  const [language, setLanguage] = useState("English");

  const [country, setCountry] = useState<any>(null);
  const [countryCode, setCountryCode] = useState("+91");
  const [showCountry, setShowCountry] = useState(false);

  const [dob, setDob] = useState(new Date());
  const [showDate, setShowDate] = useState(false);

  const [showLang, setShowLang] = useState(false);
  const [langSearch, setLangSearch] = useState("");

  // 🌍 languages (optimized)
  const languages = useMemo(
    () =>
      ISO6391.getAllNames().map((name) => ({
        label: name,
        value: name,
      })),
    []
  );

  const filteredLanguages = useMemo(() => {
    return languages.filter((l) =>
      l.label.toLowerCase().includes(langSearch.toLowerCase())
    );
  }, [langSearch, languages]);

  // ---------------- AGE ----------------
  const getAge = (date: Date) => {
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const m = today.getMonth() - date.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < date.getDate())) age--;
    return age;
  };

  // ---------------- VALIDATION ----------------
  const registerUser = () => {
    const { name, email, password, contact } = form;

    if (!name || !email || !password || !contact || !country) {
      return Alert.alert("Missing Info", "Please fill all required fields.");
    }

    if (!email.includes("@")) {
      return Alert.alert("Invalid Email", "Enter a valid email.");
    }

    if (getAge(dob) < 18) {
      return Alert.alert(
        "Age Restriction",
        "You must be at least 18 years old."
      );
    }

    Alert.alert("Confirm", "Create account? You cannot edit later.", [
      { text: "Cancel", style: "cancel" },
      { text: "Proceed", onPress: createAccountAPI },
    ]);
  };

  // ---------------- API ----------------
  const createAccountAPI = async () => {
    try {
      setLoading(true);

      const payload = {
        ...form,
        gender,
        language,
        country: country?.name?.en || "",
        country_code: countryCode,
        dob: dob.toISOString().split("T")[0],
      };

      const res = await fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        return Alert.alert("Error", data.message || "Registration failed");
      }

      Alert.alert("Success 🎉", "Account created successfully", [
        {
          text: "Go to Login",
          onPress: () => router.replace("/auth/login"),
        },
      ]);
    } catch (err) {
      Alert.alert("Network Error", "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <TouchableOpacity
  onPress={() => router.replace("/auth/login")}
  style={styles.backBtn}
>
  <Text style={styles.backText}>← Back to Login</Text>
</TouchableOpacity>
      <Text style={styles.title}>Create Account</Text>

      <Text style={styles.warning}>
        ⚠️ Fill carefully — details cannot be changed later
      </Text>

      {/* NAME */}
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={form.name}
        onChangeText={(v) => setForm({ ...form, name: v })}
      />

      {/* EMAIL */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={form.email}
        onChangeText={(v) => setForm({ ...form, email: v })}
      />

      {/* PASSWORD */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={form.password}
        onChangeText={(v) => setForm({ ...form, password: v })}
      />

      {/* COUNTRY */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => setShowCountry(true)}
      >
        <Text>🌍 {country ? country.name.en : "Select Country"}</Text>
      </TouchableOpacity>

      <CountryPicker
        show={showCountry}
        pickerButtonOnPress={(item) => {
          setCountry(item);
          setCountryCode("+" + item.dial_code);
          setShowCountry(false);
        }}
      />

      {/* PHONE */}
      <View style={styles.row}>
        <Text style={styles.code}>{countryCode}</Text>
        <TextInput
          style={styles.phone}
          placeholder="Phone"
          keyboardType="numeric"
          value={form.contact}
          onChangeText={(v) => setForm({ ...form, contact: v })}
        />
      </View>

      {/* GENDER */}
      <Text style={styles.label}>Gender</Text>
      <View style={styles.chipRow}>
        {["male", "female", "other"].map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.chip, gender === g && styles.chipActive]}
            onPress={() => setGender(g)}
          >
            <Text style={gender === g ? styles.chipTextActive : styles.chipText}>
              {g}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LANGUAGE */}
      <Text style={styles.label}>Language</Text>

      <TouchableOpacity style={styles.card} onPress={() => setShowLang(true)}>
        <Text>🌐 {language}</Text>
      </TouchableOpacity>

      {showLang && (
        <View style={styles.modal}>
          <View style={styles.modalBox}>
            <TextInput
              placeholder="Search language"
              value={langSearch}
              onChangeText={setLangSearch}
              style={styles.search}
            />

            <ScrollView>
              {filteredLanguages.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={styles.option}
                  onPress={() => {
                    setLanguage(item.value);
                    setShowLang(false);
                    setLangSearch("");
                  }}
                >
                  <Text>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity onPress={() => setShowLang(false)}>
              <Text style={{ textAlign: "center", marginTop: 10 }}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* DOB */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => setShowDate(true)}
      >
        <Text>📅 {dob.toDateString()}</Text>
      </TouchableOpacity>

      {showDate && (
        <DateTimePicker
          value={dob}
          mode="date"
          display="calendar"
          onChange={(e, d) => {
            if (d) setDob(d);
            setShowDate(false);
          }}
        />
      )}

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={registerUser}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={{ color: "#fff", fontWeight: "700" }}>
            Create Account
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

/* styles unchanged (your UI is already good) */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F0D9B5" },
  title: { fontSize: 28, fontWeight: "800", textAlign: "center" },
  warning: { textAlign: "center", marginBottom: 10, color: "darkred" },
  input: { backgroundColor: "#fff3e6", padding: 12, marginBottom: 10, borderRadius: 10 },
  card: { backgroundColor: "#fff3e6", padding: 12, marginBottom: 10, borderRadius: 10 },
  row: { flexDirection: "row", marginBottom: 10 },
  code: { padding: 10, backgroundColor: "#fff3e6", marginRight: 10 },
  phone: { flex: 1, backgroundColor: "#fff3e6", padding: 10 },
  label: { fontWeight: "700", marginBottom: 5 },
  chipRow: { flexDirection: "row", gap: 10, marginBottom: 10 },
  chip: { padding: 8, borderRadius: 20, backgroundColor: "#fff3e6" },
  chipActive: { backgroundColor: "#B77466" },
  chipText: { color: "#000" },
  chipTextActive: { color: "#fff" },
  modal: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "#000000aa", justifyContent: "center" },
  modalBox: { backgroundColor: "#fff3e6", margin: 20, padding: 15, borderRadius: 10, maxHeight: 400 },
  search: { backgroundColor: "#fff", padding: 10, marginBottom: 10 },
  option: { padding: 10, borderBottomWidth: 1 },
  button: { backgroundColor: "#B77466", padding: 15, alignItems: "center", borderRadius: 10 },
  backBtn: {
  alignSelf: "flex-start",
  marginBottom: 10,
  paddingVertical: 6,
  paddingHorizontal: 10,
  backgroundColor: "#fff3e6",
  borderRadius: 8,
},

backText: {
  fontSize: 14,
  fontWeight: "600",
  color: "#5A4938",
},
});