// // import React from "react";
// // import { View, Text, StyleSheet, Pressable } from "react-native";
// // import { SafeAreaView } from "react-native-safe-area-context";
// // import { useRouter } from "expo-router";

// // export default function RelaxNowScreen() {
// //   const router = useRouter();

// //   const options = [
// //     { title: "Breathe", icon: "🫁", route: "/relax/breathe" },
// //     { title: "Sounds", icon: "🌧️", route: "/relax/sounds" },
// //     { title: "Timer", icon: "⏱️", route: "/relax/timer" },
// //     { title: "Sleep", icon: "🌙", route: "/relax/sleep" },
// //   ];

// //   return (
// //     <SafeAreaView style={styles.container}>
// //       <Text style={styles.title}>Relax Now</Text>

// //       <View style={styles.grid}>
// //         {options.map((item, index) => (
// //           <Pressable
// //             key={index}
// //             onPress={() => router.push(item.route)}
// //             style={({ pressed }) => [
// //               styles.card,
// //               { transform: [{ scale: pressed ? 0.96 : 1 }] },
// //             ]}
// //           >
// //             <Text style={styles.icon}>{item.icon}</Text>
// //             <Text style={styles.label}>{item.title}</Text>
// //           </Pressable>
// //         ))}
// //       </View>
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: "#0F172A",
// //     padding: 20,
// //   },
// //   title: {
// //     fontSize: 28,
// //     color: "#E2E8F0",
// //     marginBottom: 30,
// //     fontWeight: "600",
// //   },
// //   grid: {
// //     flex: 1,
// //     justifyContent: "center",
// //   },
// //   card: {
// //     backgroundColor: "#1E293B",
// //     padding: 25,
// //     borderRadius: 20,
// //     alignItems: "center",
// //     marginBottom: 20,
// //   },
// //   icon: {
// //     fontSize: 40,
// //     marginBottom: 10,
// //   },
// //   label: {
// //     fontSize: 18,
// //     color: "#E2E8F0",
// //   },
// // });

// import React from "react";
// import { View, Text, StyleSheet, Pressable } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useRouter } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
// import { router } from "expo-router";

// export default function RelaxNowScreen() {
//   const router = useRouter();

//    const options = [
//   {
//     title: "Breathe",
//     icon: "leaf-outline",
//     route: "/(tabs)/pages/relax/breathe",
//   },
//     {
//       title: "Sounds",
//       icon: "rainy-outline",
//       route: "/",
//     },
//     {
//       title: "Timer",
//       icon: "time-outline",
//       route: "/relax/timer",
//     },
//     {
//       title: "Sleep",
//       icon: "moon-outline",
//       route: "/relax/sleep",
//     },
//   ];

//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.title}>Unwind</Text>

//       <View style={styles.grid}>
//         {options.map((item, index) => (
//           <Pressable
//             key={index}
//             onPress={() => router.push(item.route)}
//             style={({ pressed }) => [
//               styles.card,
//               { transform: [{ scale: pressed ? 0.96 : 1 }] },
//             ]}
//           >
//             <Ionicons name={item.icon as any} size={36} color="#38BDF8" />
//             <Text style={styles.label}>{item.title}</Text>
//           </Pressable>
//         ))}
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#020617",
//     padding: 20,
//   },
//   title: {
//     fontSize: 28,
//     color: "#E2E8F0",
//     marginBottom: 30,
//     fontWeight: "600",
//   },
//   grid: {
//     flex: 1,
//     justifyContent: "center",
//   },
//   card: {
//     backgroundColor: "#1E293B",
//     padding: 25,
//     borderRadius: 20,
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 16,
//     color: "#E2E8F0",
//     marginTop: 10,
//   },
// });

import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function RelaxNowScreen() {
  const router = useRouter();

  const options = [
    {
      title: "Breathe",
      icon: "leaf-outline",
      route: "/(tabs)/pages/relax/breathe",
    },
    {
      title: "Sounds",
      icon: "rainy-outline",
      route: "/(tabs)/pages/relax/sound",
    },
    // {
    //   title: "Timer",
    //   icon: "time-outline",
    //   route: "/(tabs)/pages/relax/timer",
    // },
    // {
    //   title: "Sleep",
    //   icon: "moon-outline",
    //   route: "/(tabs)/pages/relax/sleep",
    // },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Calm Yourself</Text>

      <View style={styles.grid}>
        {options.map((item, index) => (
          <Pressable
            key={index}
            onPress={() => router.push(item.route)}
            style={({ pressed }) => [
              styles.card,
              { transform: [{ scale: pressed ? 0.96 : 1 }] },
            ]}
          >
            <Ionicons name={item.icon as any} size={36} color="#834438" />
            <Text style={styles.label}>{item.title}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5", // warmCream (your base)
    padding: 20,
  },

  title: {
    fontSize: 28,
    color: "#B77466", // primaryCoral
    marginBottom: 30,
    fontWeight: "700",
    textAlign: "center",
  },

  grid: {
    flex: 1,
    justifyContent: "center",
  },

  card: {
    backgroundColor: "#ca9c80", // secondaryCoral
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,

    // soft shadow (makes it feel premium)
    shadowColor: "#B77466",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },

  label: {
    fontSize: 16,
    color: "#59332d", // deep text brown
    marginTop: 10,
    fontWeight: "600",
  },
});