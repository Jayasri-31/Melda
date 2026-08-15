
// ///////////////////////////////////////////////////
// import { useRouter } from "expo-router";
// import React, { useEffect, useState } from "react";
// import AnimatedSplash from "../splash";
// // import LoginScreen from "./pages/userlLoginPage";
// export default function Index() {
//   const router = useRouter();
//   const [showSplash, setShowSplash] = useState(true);

//   useEffect(() => {
//     // When splash finishes, go to home
//     if (!showSplash) {
//       // router.replace("/(tabs)/pages/home");
//          router.replace("/(tabs)/pages/userlLoginPage");
//     }
//   }, [showSplash]);

//   const finishSplash = () => {
//     setShowSplash(false);
//   };

//   // Show splash while true
//   if (showSplash) return <AnimatedSplash onFinish={finishSplash} />;

//   return null; // Home is handled by router.replace
// }
//////////////////
////////////////BCKEND
/////////////////////

// import { useRouter } from "expo-router";
// import React, { useEffect, useState } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import AnimatedSplash from "./splash";

// export default function Index() {
//   const router = useRouter();
//   const [showSplash, setShowSplash] = useState(true);

//   useEffect(() => {
//     const handleNavigation = async () => {
//       if (showSplash) return;

//       const token = await AsyncStorage.getItem("token");

//       if (token) {
//         router.replace("/(tabs)/pages/home");
//       } else {
//         router.push("/auth/login");
//         // OR use your current:
//         // router.replace("/(tabs)/pages/userlLoginPage");
//       }
//     };

//     handleNavigation();
//   }, [showSplash]);

//   const finishSplash = () => {
//     setShowSplash(false);
//   };

//   if (showSplash) return <AnimatedSplash onFinish={finishSplash} />;

//   return null;
// }


import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import AnimatedSplash from "./splash";

export default function Index() {
  const router = useRouter();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    router.replace("/role"); // 👈 go to role selection
  }, [done]);

  if (!done) return <AnimatedSplash onFinish={() => setDone(true)} />;

  return null;
}