// import { router, useLocalSearchParams } from "expo-router";
// import { useEffect, useRef, useState } from "react";
// import {
//   Dimensions,
//   LayoutAnimation,
//   Platform,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   UIManager,
//   View,
// } from "react-native";
// import ConfettiCannon from "react-native-confetti-cannon";
// import Animated, {
//   Easing,
//   FadeIn,
//   FadeInDown,
//   FadeInUp,
//   FadeOut,
//   SlideInRight,
//   useAnimatedStyle,
//   useSharedValue,
//   withRepeat,
//   withSequence,
//   withSpring,
//   withTiming,
//   ZoomIn,
// } from "react-native-reanimated";
// import { CBT_ACTIVITIES_DATA } from "../../../data/cbtActivities";

// const { width: SCREEN_WIDTH } = Dimensions.get("window");

// // Enable LayoutAnimation on Android
// if (Platform.OS === "android") {
//   UIManager.setLayoutAnimationEnabledExperimental?.(true);
// }

// // ─────────────────── Gamification Helpers ───────────────────
// const STEP_EMOJIS = ["🌱", "🌿", "🌻", "🌼", "🌸", "🌺", "🏆"];
// const getStepEmoji = (index: number, total: number) => {
//   if (index >= total) return "🏆";
//   const mapped = Math.floor((index / total) * (STEP_EMOJIS.length - 1));
//   return STEP_EMOJIS[mapped];
// };

// const getEncouragement = (step: number, total: number) => {
//   const ratio = step / total;
//   if (ratio === 0) return "Let's begin! 💪";
//   if (ratio < 0.3) return "Great start! Keep going 🌟";
//   if (ratio < 0.6) return "You're doing amazing! 🔥";
//   if (ratio < 0.9) return "Almost there! 💫";
//   return "One last step! 🎯";
// };

// // ─────────────────── XP Badge ───────────────────
// const XPBadge = ({ xp }: { xp: number }) => {
//   const scale = useSharedValue(1);

//   useEffect(() => {
//     scale.value = withSequence(
//       withSpring(1.4, { damping: 4 }),
//       withSpring(1, { damping: 6 })
//     );
//   }, [xp]);

//   const animStyle = useAnimatedStyle(() => ({
//     transform: [{ scale: scale.value }],
//   }));

//   return (
//     <Animated.View style={[styles.xpBadge, animStyle]}>
//       <Text style={styles.xpText}>⚡ {xp} XP</Text>
//     </Animated.View>
//   );
// };

// // ─────────────────── Animated Progress Bar ───────────────────
// const ProgressBar = ({
//   progress,
//   step,
//   total,
// }: {
//   progress: number;
//   step: number;
//   total: number;
// }) => {
//   const animatedProgress = useSharedValue(0);

//   useEffect(() => {
//     animatedProgress.value = withTiming(progress, {
//       duration: 600,
//       easing: Easing.bezierFn(0.25, 0.1, 0.25, 1),
//     });
//   }, [progress]);

//   const barStyle = useAnimatedStyle(() => ({
//     width: `${animatedProgress.value * 100}%`,
//   }));

//   return (
//     <View style={styles.progressContainer}>
//       <View style={styles.progressLabelRow}>
//         <Text style={styles.progressLabel}>
//           {getStepEmoji(step, total)} Step {Math.min(step + 1, total)} of{" "}
//           {total}
//         </Text>
//         <Text style={styles.progressPercent}>
//           {Math.round(progress * 100)}%
//         </Text>
//       </View>
//       <View style={styles.progressBackground}>
//         <Animated.View style={[styles.progressFill, barStyle]}>
//           <View style={styles.progressShine} />
//         </Animated.View>
//       </View>
//       <Text style={styles.encouragement}>{getEncouragement(step, total)}</Text>
//     </View>
//   );
// };

// // ─────────────────── Step Dot Indicator ───────────────────
// const StepDots = ({ current, total }: { current: number; total: number }) => (
//   <View style={styles.dotsRow}>
//     {Array.from({ length: total }).map((_, i) => (
//       <View
//         key={i}
//         style={[
//           styles.dot,
//           i < current
//             ? styles.dotCompleted
//             : i === current
//               ? styles.dotActive
//               : styles.dotInactive,
//         ]}
//       >
//         {i < current && <Text style={styles.dotCheck}>✓</Text>}
//       </View>
//     ))}
//   </View>
// );

// // ─────────────────── Main Page ───────────────────
// export default function ActivityJourneyPage() {
//   const { activity } = useLocalSearchParams<{ activity: string }>();
//   const activityData = CBT_ACTIVITIES_DATA[activity];

//   const [currentStep, setCurrentStep] = useState(-1);
//   const [responses, setResponses] = useState<string[]>([]);
//   const [showConfetti, setShowConfetti] = useState(false);
//   const [showExamples, setShowExamples] = useState(false);
//   const [xp, setXp] = useState(0);
//   const scrollRef = useRef<ScrollView>(null);

//   // Floating animation for start screen icon
//   const floatY = useSharedValue(0);
//   useEffect(() => {
//     floatY.value = withRepeat(
//       withSequence(
//         withTiming(-10, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
//         withTiming(10, { duration: 1500, easing: Easing.inOut(Easing.ease) })
//       ),
//       -1,
//       true
//     );
//   }, []);
//   const floatStyle = useAnimatedStyle(() => ({
//     transform: [{ translateY: floatY.value }],
//   }));

//   if (!activityData) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.errorText}>Activity not found 😕</Text>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => router.back()}
//         >
//           <Text style={styles.backButtonText}>Go Back</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   const totalSteps = activityData.steps.length;
//   const isLastStep = currentStep === totalSteps;
//   const step = activityData.steps[currentStep];

//   const handleNext = () => {
//     LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//     setShowExamples(false);

//     // Award XP for completing a step (if response was given)
//     if (currentStep >= 0 && responses[currentStep]?.trim()) {
//       setXp((prev) => prev + 15);
//     } else if (currentStep >= 0) {
//       setXp((prev) => prev + 5); // partial XP for skipping text
//     }

//     setCurrentStep((prev) => prev + 1);
//     scrollRef.current?.scrollTo({ y: 0, animated: true });
//   };

//   const handleBack = () => {
//     if (currentStep > 0) {
//       LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//       setShowExamples(false);
//       setCurrentStep((prev) => prev - 1);
//     }
//   };

//   useEffect(() => {
//     if (isLastStep) {
//       setShowConfetti(true);
//       setXp((prev) => prev + 50); // bonus XP for finishing
//     }
//   }, [isLastStep]);

//   // ─────────────── Start Screen ───────────────
//   if (currentStep === -1) {
//     return (
//       <View style={styles.startContainer}>
//         <Animated.View entering={FadeInDown.duration(600).delay(100)}>
//           <View style={styles.startCard}>
//             <Animated.View style={[styles.startIconWrap, floatStyle]}>
//               <Text style={styles.startIcon}>🧠</Text>
//             </Animated.View>

//             <Text style={styles.startTitle}>{activityData.title}</Text>
//             <Text style={styles.startDescription}>
//               {activityData.description}
//             </Text>

//             <View style={styles.metaRow}>
//               <View style={styles.metaChip}>
//                 <Text style={styles.metaChipText}>
//                   ⏱ {activityData.totalMinTimeMinutes} min
//                 </Text>
//               </View>
//               <View style={styles.metaChip}>
//                 <Text style={styles.metaChipText}>
//                   📝 {totalSteps} steps
//                 </Text>
//               </View>
//               <View style={[styles.metaChip, styles.xpChip]}>
//                 <Text style={styles.metaChipText}>
//                   ⚡ {totalSteps * 15 + 50} XP
//                 </Text>
//               </View>
//             </View>

//             <TouchableOpacity
//               style={styles.startButton}
//               onPress={handleNext}
//               activeOpacity={0.8}
//             >
//               <Text style={styles.startButtonText}>Begin Journey →</Text>
//             </TouchableOpacity>
//           </View>
//         </Animated.View>
//       </View>
//     );
//   }

//   // ─────────────── Step / Final ───────────────
//   return (
//     <ScrollView
//       ref={scrollRef}
//       contentContainerStyle={styles.container}
//       showsVerticalScrollIndicator={false}
//     >
//       {showConfetti && (
//         <ConfettiCannon
//           count={200}
//           origin={{ x: SCREEN_WIDTH / 2, y: -20 }}
//           fadeOut
//           fallSpeed={3500}
//           explosionSpeed={400}
//           colors={["#B77466", "#E2B59A", "#F3E2C1", "#FFD700", "#FF6B6B"]}
//         />
//       )}

//       {/* Header with XP */}
//       <View style={styles.headerRow}>
//         {currentStep > 0 && !isLastStep && (
//           <TouchableOpacity onPress={handleBack} style={styles.backNav}>
//             <Text style={styles.backNavText}>← Back</Text>
//           </TouchableOpacity>
//         )}
//         <View style={{ flex: 1 }} />
//         <XPBadge xp={xp} />
//       </View>

//       {!isLastStep && (
//         <>
//           <ProgressBar
//             progress={Math.min(currentStep + 1, totalSteps) / totalSteps}
//             step={currentStep}
//             total={totalSteps}
//           />
//           <StepDots current={currentStep} total={totalSteps} />
//         </>
//       )}

//       {!isLastStep ? (
//         <Animated.View
//           key={currentStep}
//           entering={SlideInRight.duration(400).springify()}
//         >
//           <View style={styles.stepCard}>
//             {/* Step badge */}
//             <View style={styles.stepBadge}>
//               <Text style={styles.stepBadgeText}>
//                 {getStepEmoji(currentStep, totalSteps)}
//               </Text>
//             </View>

//             <Text style={styles.stepTitle}>{step.title}</Text>
//             <Text style={styles.stepExplain}>{step.explain}</Text>

//             {/* Examples toggle */}
//             {step.examples?.length > 0 && (
//               <View style={{ marginBottom: 12 }}>
//                 <TouchableOpacity
//                   style={styles.exampleToggleButton}
//                   onPress={() => {
//                     LayoutAnimation.configureNext(
//                       LayoutAnimation.Presets.easeInEaseOut
//                     );
//                     setShowExamples((prev) => !prev);
//                   }}
//                   activeOpacity={0.7}
//                 >
//                   <Text style={styles.exampleToggleText}>
//                     {showExamples
//                       ? "💡 Hide Examples ▲"
//                       : "💡 Show Examples ▼"}
//                   </Text>
//                 </TouchableOpacity>
//                 {showExamples && (
//                   <Animated.View
//                     entering={FadeInUp.duration(300)}
//                     style={styles.examplesBox}
//                   >
//                     {step.examples.map((ex: string, i: number) => (
//                       <Animated.View
//                         key={i}
//                         entering={FadeIn.delay(i * 100)}
//                         style={styles.exampleChip}
//                       >
//                         <Text style={styles.exampleText}>"{ex}"</Text>
//                       </Animated.View>
//                     ))}
//                   </Animated.View>
//                 )}
//               </View>
//             )}

//             {/* Text Input */}
//             <View style={styles.inputWrapper}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Share your thoughts here… ✍️"
//                 placeholderTextColor="#B8A99A"
//                 multiline
//                 value={responses[currentStep] || ""}
//                 onChangeText={(text) => {
//                   const updated = [...responses];
//                   updated[currentStep] = text;
//                   setResponses(updated);
//                 }}
//               />
//               {responses[currentStep]?.trim() && (
//                 <View style={styles.inputCharCount}>
//                   <Text style={styles.inputCharText}>
//                     {responses[currentStep].length} chars
//                   </Text>
//                 </View>
//               )}
//             </View>

//             {/* Continue Button */}
//             <TouchableOpacity
//               style={[
//                 styles.button,
//                 responses[currentStep]?.trim()
//                   ? styles.buttonActive
//                   : styles.buttonMuted,
//               ]}
//               onPress={handleNext}
//               activeOpacity={0.8}
//             >
//               <Text style={styles.buttonText}>
//                 {currentStep === totalSteps - 1
//                   ? "Complete Journey 🎉"
//                   : "Continue →"}
//               </Text>
//             </TouchableOpacity>

//             {!responses[currentStep]?.trim() && (
//               <Text style={styles.skipHint}>
//                 You can continue without writing, but reflecting earns more XP!
//               </Text>
//             )}
//           </View>
//         </Animated.View>
//       ) : (
//         // ─────────────── Final Summary ───────────────
//         <Animated.View entering={ZoomIn.duration(500).springify()}>
//           <View style={styles.finalCard}>
//             <View style={styles.trophyWrap}>
//               <Text style={styles.trophyEmoji}>🏆</Text>
//             </View>

//             <Text style={styles.finalTitle}>Journey Complete!</Text>
//             <Text style={styles.finalSubtitle}>
//               You've earned {xp} XP for this reflection
//             </Text>

//             {/* Stats row */}
//             <View style={styles.statsRow}>
//               <View style={styles.statBox}>
//                 <Text style={styles.statNumber}>{totalSteps}</Text>
//                 <Text style={styles.statLabel}>Steps</Text>
//               </View>
//               <View style={styles.statBox}>
//                 <Text style={styles.statNumber}>
//                   {responses.filter((r) => r?.trim()).length}
//                 </Text>
//                 <Text style={styles.statLabel}>Responses</Text>
//               </View>
//               <View style={styles.statBox}>
//                 <Text style={styles.statNumber}>{xp}</Text>
//                 <Text style={styles.statLabel}>XP Earned</Text>
//               </View>
//             </View>

//             {/* Responses summary */}
//             <Text style={styles.sectionTitle}>Your Reflections</Text>
//             {activityData.steps.map((s: any, i: number) => (
//               <Animated.View
//                 key={i}
//                 entering={FadeInDown.delay(i * 120)}
//                 style={styles.summaryItem}
//               >
//                 <View style={styles.summaryHeader}>
//                   <Text style={styles.summaryEmoji}>
//                     {getStepEmoji(i, totalSteps)}
//                   </Text>
//                   <Text style={styles.summaryTitle}>{s.title}</Text>
//                 </View>
//                 <Text style={styles.summaryText}>
//                   {responses[i]?.trim() || "— skipped —"}
//                 </Text>
//               </Animated.View>
//             ))}

//             {/* Reframe */}
//             {activityData.reframeExamples?.[0] && (
//               <Animated.View
//                 entering={FadeInDown.delay(totalSteps * 120 + 200)}
//                 style={styles.reframeBox}
//               >
//                 <Text style={styles.reframeTitle}>✨ Gentle Reframe</Text>
//                 <Text style={styles.reframeText}>
//                   {activityData.reframeExamples[0]}
//                 </Text>
//               </Animated.View>
//             )}

//             <TouchableOpacity
//               style={[styles.button, styles.doneButton]}
//               onPress={() => router.back()}
//               activeOpacity={0.8}
//             >
//               <Text style={styles.doneButtonText}>Finish & Return 🌟</Text>
//             </TouchableOpacity>
//           </View>
//         </Animated.View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   // ─────────────── Start Screen ───────────────
//   startContainer: {
//     flex: 1,
//     backgroundColor: "#C9A68E",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   startCard: {
//     backgroundColor: "#FFF8F0",
//     borderRadius: 28,
//     padding: 32,
//     shadowColor: "#5A4938",
//     shadowOpacity: 0.15,
//     shadowRadius: 20,
//     shadowOffset: { width: 0, height: 8 },
//     elevation: 10,
//     width: "100%",
//     alignItems: "center",
//   },
//   startIconWrap: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     backgroundColor: "#F3E2C1",
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 20,
//   },
//   startIcon: { fontSize: 40 },
//   startTitle: {
//     fontSize: 26,
//     fontWeight: "800",
//     color: "#5A3E30",
//     marginBottom: 10,
//     textAlign: "center",
//     letterSpacing: 0.3,
//   },
//   startDescription: {
//     fontSize: 15,
//     color: "#7D6C58",
//     marginBottom: 20,
//     lineHeight: 22,
//     textAlign: "center",
//   },
//   metaRow: {
//     flexDirection: "row",
//     gap: 8,
//     marginBottom: 24,
//     flexWrap: "wrap",
//     justifyContent: "center",
//   },
//   metaChip: {
//     backgroundColor: "#F3E2C1",
//     paddingVertical: 6,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//   },
//   xpChip: {
//     backgroundColor: "#FFE8B8",
//   },
//   metaChipText: {
//     fontSize: 13,
//     fontWeight: "600",
//     color: "#7D6C58",
//   },
//   startButton: {
//     backgroundColor: "#B77466",
//     paddingVertical: 16,
//     paddingHorizontal: 40,
//     borderRadius: 20,
//     alignItems: "center",
//     shadowColor: "#B77466",
//     shadowOpacity: 0.4,
//     shadowRadius: 12,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 6,
//     width: "100%",
//   },
//   startButtonText: {
//     color: "#FFF8F0",
//     fontWeight: "800",
//     fontSize: 17,
//     letterSpacing: 0.5,
//   },

//   // ─────────────── Main Container ───────────────
//   container: {
//     padding: 20,
//     backgroundColor: "#F5E6D3",
//     paddingBottom: 60,
//     minHeight: "100%",
//   },
//   center: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#F5E6D3",
//   },
//   errorText: {
//     fontSize: 18,
//     color: "#7D6C58",
//     marginBottom: 16,
//   },
//   backButton: {
//     backgroundColor: "#E2B59A",
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 16,
//   },
//   backButtonText: {
//     color: "#5A4938",
//     fontWeight: "600",
//   },

//   // ─────────────── Header ───────────────
//   headerRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   backNav: {
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//   },
//   backNavText: {
//     color: "#B77466",
//     fontWeight: "600",
//     fontSize: 15,
//   },

//   // ─────────────── XP Badge ───────────────
//   xpBadge: {
//     backgroundColor: "#FFE8B8",
//     paddingVertical: 6,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//     borderWidth: 1.5,
//     borderColor: "#FFD070",
//   },
//   xpText: {
//     fontSize: 14,
//     fontWeight: "800",
//     color: "#8B6914",
//   },

//   // ─────────────── Progress Bar ───────────────
//   progressContainer: {
//     marginBottom: 8,
//   },
//   progressLabelRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 6,
//   },
//   progressLabel: {
//     fontSize: 13,
//     fontWeight: "600",
//     color: "#7D6C58",
//   },
//   progressPercent: {
//     fontSize: 13,
//     fontWeight: "700",
//     color: "#B77466",
//   },
//   progressBackground: {
//     width: "100%",
//     height: 12,
//     backgroundColor: "#E8D5C0",
//     borderRadius: 12,
//     overflow: "hidden",
//   },
//   progressFill: {
//     height: "100%",
//     backgroundColor: "#B77466",
//     borderRadius: 12,
//     overflow: "hidden",
//   },
//   progressShine: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     right: 0,
//     height: 4,
//     backgroundColor: "rgba(255,255,255,0.3)",
//     borderRadius: 12,
//   },
//   encouragement: {
//     fontSize: 12,
//     color: "#B77466",
//     fontWeight: "600",
//     marginTop: 6,
//     textAlign: "center",
//   },

//   // ─────────────── Step Dots ───────────────
//   dotsRow: {
//     flexDirection: "row",
//     justifyContent: "center",
//     gap: 8,
//     marginBottom: 16,
//     marginTop: 8,
//   },
//   dot: {
//     width: 28,
//     height: 28,
//     borderRadius: 14,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   dotCompleted: {
//     backgroundColor: "#B77466",
//   },
//   dotActive: {
//     backgroundColor: "#E2B59A",
//     borderWidth: 2,
//     borderColor: "#B77466",
//   },
//   dotInactive: {
//     backgroundColor: "#E8D5C0",
//   },
//   dotCheck: {
//     color: "#FFF8F0",
//     fontSize: 12,
//     fontWeight: "800",
//   },

//   // ─────────────── Step Card ───────────────
//   stepCard: {
//     backgroundColor: "#FFF8F0",
//     borderRadius: 24,
//     padding: 24,
//     shadowColor: "#5A4938",
//     shadowOpacity: 0.08,
//     shadowRadius: 16,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 4,
//     marginBottom: 20,
//   },
//   stepBadge: {
//     width: 48,
//     height: 48,
//     borderRadius: 24,
//     backgroundColor: "#F3E2C1",
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 14,
//     alignSelf: "center",
//   },
//   stepBadgeText: {
//     fontSize: 24,
//   },
//   stepTitle: {
//     fontSize: 20,
//     fontWeight: "800",
//     color: "#5A3E30",
//     marginBottom: 8,
//     textAlign: "center",
//   },
//   stepExplain: {
//     fontSize: 14,
//     color: "#7D6C58",
//     lineHeight: 21,
//     marginBottom: 16,
//     textAlign: "center",
//   },

//   // Examples
//   exampleToggleButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     backgroundColor: "#F3E2C1",
//     borderRadius: 14,
//     alignSelf: "center",
//   },
//   exampleToggleText: {
//     color: "#B77466",
//     fontWeight: "700",
//     fontSize: 13,
//   },
//   examplesBox: {
//     marginTop: 12,
//     gap: 6,
//   },
//   exampleChip: {
//     backgroundColor: "#F3E2C1",
//     paddingVertical: 10,
//     paddingHorizontal: 16,
//     borderRadius: 16,
//     borderLeftWidth: 3,
//     borderLeftColor: "#B77466",
//   },
//   exampleText: {
//     fontSize: 13,
//     color: "#5A4938",
//     fontStyle: "italic",
//   },

//   // Input
//   inputWrapper: {
//     marginBottom: 18,
//   },
//   input: {
//     minHeight: 120,
//     backgroundColor: "#FAF0E4",
//     borderRadius: 18,
//     padding: 16,
//     fontSize: 15,
//     textAlignVertical: "top",
//     borderWidth: 1.5,
//     borderColor: "#E2D0BC",
//     color: "#5A4938",
//     lineHeight: 22,
//   },
//   inputCharCount: {
//     position: "absolute",
//     bottom: 8,
//     right: 12,
//   },
//   inputCharText: {
//     fontSize: 11,
//     color: "#B8A99A",
//   },

//   // Buttons
//   button: {
//     paddingVertical: 16,
//     borderRadius: 18,
//     alignItems: "center",
//     marginTop: 4,
//   },
//   buttonActive: {
//     backgroundColor: "#B77466",
//     shadowColor: "#B77466",
//     shadowOpacity: 0.3,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 4,
//   },
//   buttonMuted: {
//     backgroundColor: "#D4A998",
//   },
//   buttonText: {
//     color: "#FFF8F0",
//     fontWeight: "800",
//     fontSize: 16,
//     letterSpacing: 0.3,
//   },
//   skipHint: {
//     fontSize: 11,
//     color: "#B8A99A",
//     textAlign: "center",
//     marginTop: 8,
//     fontStyle: "italic",
//   },

//   // ─────────────── Final Card ───────────────
//   finalCard: {
//     backgroundColor: "#FFF8F0",
//     borderRadius: 28,
//     padding: 28,
//     shadowColor: "#5A4938",
//     shadowOpacity: 0.1,
//     shadowRadius: 20,
//     shadowOffset: { width: 0, height: 6 },
//     elevation: 6,
//   },
//   trophyWrap: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     backgroundColor: "#FFE8B8",
//     alignItems: "center",
//     justifyContent: "center",
//     alignSelf: "center",
//     marginBottom: 16,
//   },
//   trophyEmoji: { fontSize: 40 },
//   finalTitle: {
//     fontSize: 24,
//     fontWeight: "800",
//     color: "#5A3E30",
//     marginBottom: 6,
//     textAlign: "center",
//   },
//   finalSubtitle: {
//     fontSize: 14,
//     color: "#B77466",
//     marginBottom: 20,
//     textAlign: "center",
//     fontWeight: "600",
//   },

//   // Stats
//   statsRow: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     marginBottom: 24,
//     gap: 8,
//   },
//   statBox: {
//     flex: 1,
//     backgroundColor: "#F3E2C1",
//     borderRadius: 16,
//     padding: 14,
//     alignItems: "center",
//   },
//   statNumber: {
//     fontSize: 22,
//     fontWeight: "800",
//     color: "#B77466",
//   },
//   statLabel: {
//     fontSize: 11,
//     fontWeight: "600",
//     color: "#7D6C58",
//     marginTop: 2,
//   },

//   // Summary
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#5A3E30",
//     marginBottom: 12,
//   },
//   summaryItem: {
//     marginBottom: 12,
//     backgroundColor: "#FAF0E4",
//     padding: 14,
//     borderRadius: 16,
//     borderLeftWidth: 3,
//     borderLeftColor: "#B77466",
//   },
//   summaryHeader: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//     marginBottom: 4,
//   },
//   summaryEmoji: { fontSize: 16 },
//   summaryTitle: {
//     fontSize: 13,
//     fontWeight: "700",
//     color: "#5A3E30",
//   },
//   summaryText: {
//     fontSize: 14,
//     color: "#7D6C58",
//     marginTop: 4,
//     lineHeight: 20,
//   },

//   // Reframe
//   reframeBox: {
//     marginTop: 20,
//     backgroundColor: "#F3E2C1",
//     padding: 18,
//     borderRadius: 18,
//     borderWidth: 1,
//     borderColor: "#E2D0BC",
//   },
//   reframeTitle: {
//     fontSize: 15,
//     fontWeight: "800",
//     color: "#5A3E30",
//     marginBottom: 8,
//   },
//   reframeText: {
//     fontSize: 14,
//     color: "#7D6C58",
//     lineHeight: 21,
//     fontStyle: "italic",
//   },

//   // Done button
//   doneButton: {
//     backgroundColor: "#B77466",
//     marginTop: 24,
//     shadowColor: "#B77466",
//     shadowOpacity: 0.3,
//     shadowRadius: 12,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 6,
//   },
//   doneButtonText: {
//     color: "#FFF8F0",
//     fontWeight: "800",
//     fontSize: 17,
//     letterSpacing: 0.5,
//   },
// });
///////////////////////////////////////////////////////
///////////////////////////////
///////////////////////////
////////////////////////////////////////////



import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
} from "react-native";
import { CBT_ACTIVITIES_DATA } from "../../../data/cbtActivities";

export default function ActivityJourneyPage() {
  const { activity } = useLocalSearchParams<{ activity: string }>();
  const activityData = CBT_ACTIVITIES_DATA[activity];

  const [currentStep, setCurrentStep] = useState(-1);
  const [responses, setResponses] = useState<string[]>([]);
  const [showExamples, setShowExamples] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  if (!activityData) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Activity not found</Text>
      </View>
    );
  }

  const totalSteps = activityData.steps.length;
  const isLastStep = currentStep === totalSteps;
  const step = activityData.steps[currentStep];

  const handleNext = () => {
    setShowExamples(false);
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // ─────────────── START SCREEN ───────────────
  if (currentStep === -1) {
    return (
      <View style={styles.startContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>{activityData.title}</Text>

          <Text style={styles.description}>
            Take a few quiet minutes for yourself.
          </Text>

          <Text style={styles.description}>
            This guided reflection will help you explore your thoughts with clarity and without judgment.
          </Text>

          <Text style={styles.description}>
            There are no right or wrong answers — just your experience.
          </Text>

          <TouchableOpacity onPress={() => setShowInfo(true)}>
            <Text style={styles.learnMore}>Learn more</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryBtn} onPress={handleNext}>
            <Text style={styles.primaryText}>Begin</Text>
          </TouchableOpacity>
        </View>

        {/* MODAL */}
        <Modal visible={showInfo} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>About this exercise</Text>

              <Text style={styles.modalText}>
                This activity is based on cognitive behavioral techniques.
              </Text>

              <Text style={styles.modalText}>
                You will go through a few guided questions designed to help you understand your thoughts and reactions more clearly.
              </Text>

              <Text style={styles.modalText}>
                Take your time and answer honestly. This space is for you.
              </Text>

              <TouchableOpacity onPress={() => setShowInfo(false)}>
                <Text style={styles.modalClose}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  // ─────────────── MAIN FLOW ───────────────
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {!isLastStep ? (
        <View style={styles.card}>
          {/* Step indicator */}
          <Text style={styles.stepIndicator}>
            Step {currentStep + 1} of {totalSteps}
          </Text>

          {/* Title */}
          <Text style={styles.stepTitle}>{step.title}</Text>

          {/* Explanation */}
          <Text style={styles.stepExplain}>{step.explain}</Text>

          {/* Examples */}
          {step.examples?.length > 0 && (
            <>
              <TouchableOpacity
                onPress={() => setShowExamples(!showExamples)}
              >
                <Text style={styles.learnMore}>
                  {showExamples ? "Hide examples" : "View examples"}
                </Text>
              </TouchableOpacity>

              {showExamples && (
                <View style={styles.examplesBox}>
                  {step.examples.map((ex: string, i: number) => (
                    <Text key={i} style={styles.exampleText}>
                      • {ex}
                    </Text>
                  ))}
                </View>
              )}
            </>
          )}

          {/* Input */}
          <TextInput
            style={styles.input}
            placeholder="Write whatever comes to mind…"
            placeholderTextColor="#999"
            multiline
            value={responses[currentStep] || ""}
            onChangeText={(text) => {
              const updated = [...responses];
              updated[currentStep] = text;
              setResponses(updated);
            }}
          />

          <Text style={styles.helperText}>
            This is private. Be as honest as you can.
          </Text>

          {/* Buttons */}
          <View style={styles.row}>
            {currentStep > 0 && (
              <TouchableOpacity style={styles.secondaryBtn} onPress={handleBack}>
                <Text style={styles.secondaryText}>Back</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.primaryBtn} onPress={handleNext}>
              <Text style={styles.primaryText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        // ─────────────── FINAL ───────────────
        <View style={styles.card}>
          <Text style={styles.title}>Reflection Complete</Text>

          <Text style={styles.description}>
            Take a moment to review your thoughts.
          </Text>

          {activityData.steps.map((s: any, i: number) => (
            <View key={i} style={styles.summaryItem}>
              <Text style={styles.summaryTitle}>{s.title}</Text>
              <Text style={styles.summaryText}>
                {responses[i] || "—"}
              </Text>
            </View>
          ))}

         

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.primaryText}>Finish</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

// ─────────────── STYLES ───────────────
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F7EFE5",
    flexGrow: 1,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  startContainer: {
    flex: 1,
    backgroundColor: "#F7EFE5",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#3E3E3E",
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    color: "#6B6B6B",
    marginBottom: 10,
    lineHeight: 20,
  },

  stepIndicator: {
    fontSize: 12,
    color: "#999",
    marginBottom: 8,
  },

  stepTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
    color: "#3E3E3E",
  },

  stepExplain: {
    fontSize: 14,
    color: "#6B6B6B",
    marginBottom: 12,
  },

  input: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: "#E5D6C6",
    borderRadius: 12,
    padding: 12,
    marginTop: 10,
    color: "#333",
    textAlignVertical: "top",
  },

  helperText: {
    fontSize: 12,
    color: "#888",
    marginTop: 6,
  },

  learnMore: {
    color: "#B77466",
    marginTop: 8,
    marginBottom: 10,
    textDecorationLine: "underline",
  },

  primaryBtn: {
    backgroundColor: "#B77466",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },

  primaryText: {
    color: "#FFF",
    fontWeight: "600",
  },

  secondaryBtn: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#E5D6C6",
    marginRight: 10,
  },

  secondaryText: {
    color: "#3E3E3E",
  },

  row: {
    flexDirection: "row",
    marginTop: 10,
  },

  examplesBox: {
    backgroundColor: "#F7EFE5",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  exampleText: {
    fontSize: 13,
    color: "#5A4938",
  },

  summaryItem: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#F7EFE5",
    borderRadius: 10,
  },

  summaryTitle: {
    fontWeight: "600",
    marginBottom: 4,
  },

  summaryText: {
    color: "#555",
  },

  reframeBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#F0E0D6",
    borderRadius: 12,
  },

  reframeTitle: {
    fontWeight: "700",
    marginBottom: 5,
  },

  reframeText: {
    color: "#5A4938",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },

  modalCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  modalText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 8,
  },

  modalClose: {
    marginTop: 10,
    color: "#B77466",
    textAlign: "right",
    fontWeight: "600",
  },

  errorText: {
    color: "#777",
  },
});