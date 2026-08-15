
// import { useLocalSearchParams } from "expo-router";
// import { useEffect, useState } from "react";
// import { View, Text, ActivityIndicator, StyleSheet, ScrollView } from "react-native";

// const BASE_URL =
//   "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/assessments";

// export default function AssessmentTest() {
//   const { id } = useLocalSearchParams();

//   const [loading, setLoading] = useState(true);
//   const [assessment, setAssessment] = useState<any>(null);

//   useEffect(() => {
//     if (typeof id === "string") {
//       fetchAssessment(id);
//     }
//   }, [id]);

//   const fetchAssessment = async (assessmentId: string) => {
//     try {
//       console.log("id:", assessmentId);

//       const res = await fetch(`${BASE_URL}/${assessmentId}`);
//       const data = await res.json();

//       console.log("API response:", data);

//       // ✅ FIX: extract inner data
//       setAssessment(data.data);
//     } catch (err) {
//       console.log("Fetch error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="#4F46E5" />
//       </View>
//     );
//   }

//   if (!assessment) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.errorText}>No data found</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>{assessment.title}</Text>

//       <Text style={styles.subtitle}>{assessment.description}</Text>

//       <View style={styles.card}>
//         {assessment.questions?.map((q: any, index: number) => (
//           <View key={q.id || index} style={styles.questionBox}>
//             <Text style={styles.questionText}>
//               {index + 1}. {q.text}
//             </Text>
//           </View>
//         ))}
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: "#F9FAFB",
//   },

//   center: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   title: {
//     fontSize: 22,
//     fontWeight: "700",
//     color: "#111827",
//     marginBottom: 6,
//   },

//   subtitle: {
//     fontSize: 14,
//     color: "#6B7280",
//     marginBottom: 16,
//   },

//   card: {
//     backgroundColor: "#FFFFFF",
//     padding: 12,
//     borderRadius: 12,
//     elevation: 2,
//   },

//   questionBox: {
//     paddingVertical: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: "#E5E7EB",
//   },

//   questionText: {
//     fontSize: 15,
//     color: "#111827",
//   },

//   errorText: {
//     color: "red",
//     fontSize: 16,
//   },
// });

////////////
////////////
////////////////////
//////////////////////
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/assessments";

export default function AssessmentTest() {
  const { id } = useLocalSearchParams();

  const [loading, setLoading] = useState(true);
  const [assessment, setAssessment] = useState<any>(null);

  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (typeof id === "string") {
      fetchAssessment(id);
    }
  }, [id]);

  const fetchAssessment = async (assessmentId: string) => {
    try {
      const res = await fetch(`${BASE_URL}/${assessmentId}`);
      const data = await res.json();
      setAssessment(data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle answer click
  const handleAnswer = (index: number) => {
    const question = assessment.questions[currentQ];

    // scoring logic
    let value = index + 1;
    if (question.reverse) {
      value = assessment.scale.length - index;
    }

    const updated = [...answers, value];
    setAnswers(updated);

    if (currentQ + 1 < assessment.questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      calculateResult(updated);
    }
  };

  // ✅ Calculate score + result
  const calculateResult = (answersArr: number[]) => {
    const total = answersArr.reduce((a, b) => a + b, 0);
    setScore(total);

    const res = assessment.results.find(
      (r: any) => total >= r.minScore && total <= r.maxScore
    );

    setResult(res);
    setStep("result");
  };

  // ✅ Loading
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  if (!assessment) {
    return (
      <View style={styles.center}>
        <Text>No data found</Text>
      </View>
    );
  }

  // =========================
  // 🎬 INTRO SCREEN
  // =========================
  if (step === "intro") {
    return (
      <View style={[styles.center, styles.container]}>
        <View style={styles.dialog}>
          <Text style={styles.title}>{assessment.title}</Text>
          <Text style={styles.subtitle}>{assessment.description}</Text>
         

          <TouchableOpacity
            style={styles.startBtn}
            onPress={() => setStep("quiz")}
          >
            <Text style={styles.startText}>Start</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // =========================
  // ❓ QUIZ SCREEN
  // =========================
 if (step === "quiz") {
  const question = assessment.questions[currentQ];
  const progress = (currentQ / assessment.questions.length) * width;

  return (
    <View style={styles.container}>
      {/* Progress */}
      <View style={styles.progressBg}>
        <View style={[styles.progressFill, { width: progress }]} />
      </View>

      <Text style={styles.qCount}>
        Question {currentQ + 1} / {assessment.questions.length}
      </Text>

      {/* Question takes top space */}
      <View style={{ flex: 0.4, justifyContent: "center" }}>
        <Text style={styles.question}>{question.text}</Text>
      </View>

      {/* Options take major space */}
      <View style={styles.optionsContainer}>
        {assessment.scale.map((option: string, index: number) => (
          <TouchableOpacity
            key={index}
            style={styles.option}
            onPress={() => handleAnswer(index)}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

  // =========================
  // 🏁 RESULT SCREEN
  // =========================
 return (
  <View style={styles.container}>
    <Text style={styles.resultTitle}>Your Result</Text>

    <Text style={styles.score}>Score: {score}</Text>

    <View style={styles.resultCard}>
      <Text style={styles.level}>{result?.level?.toUpperCase()}</Text>
      <Text style={styles.message}>{result?.message}</Text>
    </View>

    {/* Suggestions */}
    <View style={styles.suggestionBox}>
      <Text style={styles.suggestionTitle}>Suggestions</Text>

      {result?.activities?.map((act: string, i: number) => (
        <Text key={i} style={styles.suggestionItem}>
          • {act.replaceAll("_", " ")}
        </Text>
      ))}
    </View>

    {/* Buttons */}
    <TouchableOpacity
      style={styles.primaryBtn}
      onPress={() => {
        setStep("intro");
        setCurrentQ(0);
        setAnswers([]);
        setScore(0);
      }}
    >
      <Text style={styles.btnText}>Retake</Text>
    </TouchableOpacity>

   <TouchableOpacity
  style={styles.secondaryBtn}
  onPress={() => router.replace("/(tabs)/pages/home")}
>
  <Text style={styles.secondaryText}>Go Home</Text>
</TouchableOpacity>
  </View>
);
}

// =========================
// 🎨 STYLES
// =========================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F0D9B5",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // ✅ INTRO DIALOG
  dialog: {
    backgroundColor: "#F6E7E4",
    padding: 22,
    borderRadius: 18,
    width: "85%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#59332d",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#7A4A43",
    marginBottom: 20,
    lineHeight: 20,
  },

  startBtn: {
    backgroundColor: "#B77466",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  startText: {
    color: "#fff",
    fontWeight: "600",
  },

  // ✅ Progress
  progressBg: {
    height: 5,
    backgroundColor: "#E8CFCB",
    borderRadius: 10,
    marginBottom: 18,
  },

  progressFill: {
    height: 5,
    backgroundColor: "#B77466",
    borderRadius: 10,
  },

  qCount: {
    fontSize: 13,
    color: "#59332d",
    marginBottom: 8,
  },

  // ✅ QUESTION
  question: {
    fontSize: 21,
    fontWeight: "700",
    color: "#59332d",
    textAlign: "center",
    marginBottom: 18,
    paddingHorizontal: 6,
  },

  // ✅ OPTIONS (clean + soft depth)
  optionsContainer: {
    marginTop: 10,
  },

  option: {
    backgroundColor: "#B77466",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },

  optionText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },

  // ✅ RESULT
  resultTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#59332d",
    marginBottom: 10,
  },

  score: {
    fontSize: 17,
    color: "#59332d",
    marginBottom: 16,
  },

  resultCard: {
    backgroundColor: "#9A5F54",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },

  level: {
    fontSize: 17,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },

  message: {
    fontSize: 14,
    color: "#fff",
  },

  // ✅ Suggestions (lighter contrast)
  suggestionBox: {
    backgroundColor: "#F6E7E4",
    padding: 14,
    borderRadius: 12,
    marginBottom: 18,
  },

  suggestionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#59332d",
    marginBottom: 8,
  },

  suggestionItem: {
    fontSize: 15,
    color: "#59332d",
    marginBottom: 4,
  },

  // ✅ Buttons
  primaryBtn: {
    backgroundColor: "#B77466",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },

  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#B77466",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontWeight: "600",
  },

  secondaryText: {
    color: "#B77466",
    fontWeight: "600",
  },
});