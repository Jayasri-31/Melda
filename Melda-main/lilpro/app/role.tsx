// import { View, Text, Pressable, StyleSheet } from "react-native";
// import { useRouter } from "expo-router";

// export default function RoleScreen() {
//   const router = useRouter();

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Choose Your Role</Text>

//       <Pressable
//         style={styles.button}
//         onPress={() => router.push("/auth/login")}
//       >
//         <Text style={styles.text}>Login as User</Text>
//       </Pressable>

//       <Pressable
//         style={[styles.button, styles.therapist]}
//         onPress={() => router.push("/therapistpages/login")}
//       >
//         <Text style={styles.text}>Login as Therapist</Text>
//       </Pressable>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     gap: 20,
//     backgroundColor: "#f5f5f5",
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: "#4f46e5",
//     padding: 15,
//     borderRadius: 10,
//     width: 220,
//     alignItems: "center",
//   },
//   therapist: {
//     backgroundColor: "#16a34a",
//   },
//   text: {
//     color: "white",
//     fontWeight: "600",
//   },
// });



import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RoleScreen() {
  const router = useRouter();

  // 👤 USER
  const handleUser = async () => {
    const token = await AsyncStorage.getItem("token");

    if (token) {
      router.push("/(tabs)/pages/home");
    } else {
      router.push("/auth/login");
    }
  };

  // 🧑‍⚕️ THERAPIST
  const handleTherapist = async () => {
    const therapistToken = await AsyncStorage.getItem("therapistToken");

    if (therapistToken) {
      router.push("/therapistpages/home");
    } else {
      router.push("/therapistpages/login");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Role</Text>

      <Pressable style={styles.button} onPress={handleUser}>
        <Text style={styles.text}>Login as User</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.therapist]}
        onPress={handleTherapist}
      >
        <Text style={styles.text}>Login as Therapist</Text>
      </Pressable>
    </View>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     gap: 20,
//     backgroundColor: "#f5f5f5",
//   },

//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     marginBottom: 20,
//   },

//   button: {
//     backgroundColor: "#4f46e5",
//     padding: 15,
//     borderRadius: 10,
//     width: 220,
//     alignItems: "center",
//   },

//   therapist: {
//     backgroundColor: "#16a34a",
//   },

//   text: {
//     color: "white",
//     fontWeight: "600",
//   },
// });

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    backgroundColor: "#F0D9B5",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 25,
    color: "#5A4938",
  },

  button: {
    backgroundColor: "#b17063",
    padding: 16,
    borderRadius: 12,
    width: 240,
    alignItems: "center",
  },

  therapist: {
    backgroundColor: "#824f44",
  },

  text: {
    color: "#F0D9B5",
    fontWeight: "700",
    fontSize: 15,
  },
});