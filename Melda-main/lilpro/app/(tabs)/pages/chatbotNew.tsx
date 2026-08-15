// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
//   SafeAreaView,
//   StyleSheet,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const BASE_URL = "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/chat";

// type Message = {
//   role: "user" | "assistant";
//   text: string;
// };

// export default function ChatScreen() {
//   const [input, setInput] = useState("");
//   const [chatId, setChatId] = useState<string | null>(null);
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [loading, setLoading] = useState(false);

//   // ---------------- TOKEN ----------------
//   const getHeaders = async () => {
//     const token = await AsyncStorage.getItem("token");

//     return {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${token}`,
//     };
//   };

//   // ---------------- CREATE CHAT ----------------
//   const createChat = async () => {
//     const res = await fetch(`${BASE_URL}/create`, {
//       method: "POST",
//       headers: await getHeaders(),
//       body: JSON.stringify({ title: "New Chat" }),
//     });

//     const data = await res.json();

//     setChatId(data._id);
//     setMessages([]);

//     return data._id;
//   };

//   // ---------------- OPEN CHAT ----------------
//   const openChat = async (id: string) => {
//     setChatId(id);

//     const res = await fetch(`${BASE_URL}/messages/${id}`, {
//       headers: await getHeaders(),
//     });

//     const data = await res.json();
//     setMessages(data);
//   };

//   // ---------------- SEND MESSAGE ----------------
//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const text = input;
//     setInput("");

//     let id = chatId;

//     if (!id) {
//       id = await createChat();
//     }

//     // UI update (user msg)
//     setMessages((prev) => [...prev, { role: "user", text }]);

//     try {
//       setLoading(true);

//       const res = await fetch(`${BASE_URL}/message`, {
//         method: "POST",
//         headers: await getHeaders(),
//         body: JSON.stringify({
//           chatId: id,
//           text,
//           role: "user",
//         }),
//       });

//       // SAFE JSON check (prevents "<html>" crash)
//       const contentType = res.headers.get("content-type");

//       if (!contentType?.includes("application/json")) {
//         const errText = await res.text();
//         console.log("❌ Backend returned HTML:", errText);
//         return;
//       }

//       const data = await res.json();

//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", text: data.reply },
//       ]);
//     } catch (err) {
//       console.log("sendMessage error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ---------------- DELETE CHAT ----------------
//   const deleteChat = async () => {
//     if (!chatId) return;

//     await fetch(`${BASE_URL}/${chatId}`, {
//       method: "DELETE",
//       headers: await getHeaders(),
//     });

//     setChatId(null);
//     setMessages([]);
//   };

//   // ---------------- UI ----------------
//   return (
//     <SafeAreaView style={styles.container}>

//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={createChat}>
//           <Text style={styles.headerBtn}>+ New Chat</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={deleteChat}>
//           <Text style={styles.deleteBtn}>Delete</Text>
//         </TouchableOpacity>
//       </View>

//       {/* MESSAGES */}
//       <FlatList
//         data={messages}
//         keyExtractor={(_, i) => i.toString()}
//         renderItem={({ item }) => (
//           <View
//             style={[
//               styles.msg,
//               item.role === "user" ? styles.user : styles.bot,
//             ]}
//           >
//             <Text style={{ color: "#000" }}>{item.text}</Text>
//           </View>
//         )}
//       />

//       {/* INPUT */}
//       <View style={styles.inputRow}>
//         <TextInput
//           value={input}
//           onChangeText={setInput}
//           placeholder="Type message..."
//           style={styles.input}
//         />

//         <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
//           <Text style={{ color: "#fff" }}>Send</Text>
//         </TouchableOpacity>
//       </View>

//       {loading && (
//         <Text style={{ textAlign: "center" }}>Thinking...</Text>
//       )}

//     </SafeAreaView>
//   );
// }

// // ---------------- STYLES ----------------
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f5f6fa" },

//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     padding: 10,
//     backgroundColor: "#2f3640",
//   },

//   headerBtn: {
//     color: "#fff",
//     fontWeight: "bold",
//   },

//   deleteBtn: {
//     color: "#ff4757",
//     fontWeight: "bold",
//   },

//   msg: {
//     padding: 10,
//     margin: 5,
//     borderRadius: 10,
//     maxWidth: "80%",
//   },

//   user: {
//     alignSelf: "flex-end",
//     backgroundColor: "#4a69bd",
//   },

//   bot: {
//     alignSelf: "flex-start",
//     backgroundColor: "#dcdde1",
//   },

//   inputRow: {
//     flexDirection: "row",
//     padding: 10,
//   },

//   input: {
//     flex: 1,
//     borderWidth: 1,
//     padding: 10,
//     borderRadius: 10,
//   },

//   sendBtn: {
//     backgroundColor: "#0097e6",
//     padding: 10,
//     marginLeft: 5,
//     borderRadius: 10,
//   },
// });




import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Pressable,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Feather } from "@expo/vector-icons";

const BASE_URL =
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda/chat";

type Message = {
  role: "user" | "assistant";
  text: string;
};

type Chat = {
  _id: string;
  title: string;
};

export default function ChatScreen() {
  const [input, setInput] = useState("");
  const [chatId, setChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // chats
  const [chatHistory, setChatHistory] = useState<Chat[]>([]);

  // long press modal
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);

  // rename modal
  const [renameVisible, setRenameVisible] = useState(false);
  const [renameText, setRenameText] = useState("");

  // ---------------- TOKEN ----------------
  const getHeaders = async () => {
    const token = await AsyncStorage.getItem("token");

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // ---------------- CREATE CHAT ----------------
  // const createChat = async () => {
  //   try {
  //     const res = await fetch(`${BASE_URL}/create`, {
  //       method: "POST",
  //       headers: await getHeaders(),
  //       body: JSON.stringify({ title: "New Chat" }),
  //     });

  //     const data = await res.json();

  //     const newChat = {
  //       _id: data._id,
  //       title: data.title || "New Chat",
  //     };

  //     setChatHistory((prev) => [newChat, ...prev]);

  //     setChatId(data._id);
  //     setMessages([]);
  //     setSidebarOpen(false);

  //     return data._id;
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  // // ---------------- OPEN CHAT ----------------
  // const openChat = async (id: string) => {
  //   try {
  //     setChatId(id);

  //     const res = await fetch(`${BASE_URL}/messages/${id}`, {
  //       headers: await getHeaders(),
  //     });

  //     const data = await res.json();

  //     setMessages(Array.isArray(data) ? data : []);
  //     setSidebarOpen(false);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  // // ---------------- SEND MESSAGE ----------------
  // const sendMessage = async () => {
  //   if (!input.trim()) return;

  //   const text = input;
  //   setInput("");

  //   let id = chatId;

  //   if (!id) {
  //     id = await createChat();
  //   }

  //   // optimistic UI
  //   setMessages((prev) => [...prev, { role: "user", text }]);

  //   try {
  //     setLoading(true);

  //     const res = await fetch(`${BASE_URL}/message`, {
  //       method: "POST",
  //       headers: await getHeaders(),
  //       body: JSON.stringify({
  //         chatId: id,
  //         text,
  //       }),
  //     });

  //     const data = await res.json();

  //     setMessages((prev) => [
  //       ...prev,
  //       {
  //         role: "assistant",
  //         text: data.reply || "Temporary AI reply",
  //       },
  //     ]);

  //     // update chat title from first message
  //     setChatHistory((prev) =>
  //       prev.map((chat) =>
  //         chat._id === id
  //           ? {
  //               ...chat,
  //               title:
  //                 chat.title === "New Chat"
  //                   ? text.slice(0, 25)
  //                   : chat.title,
  //             }
  //           : chat
  //       )
  //     );
  //   } catch (err) {
  //     console.log(err);
  //     Alert.alert("Error", "Failed to send message");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // // ---------------- DELETE CHAT ----------------
  // const deleteChat = async (id: string) => {
  //   try {
  //     await fetch(`${BASE_URL}/${id}`, {
  //       method: "DELETE",
  //       headers: await getHeaders(),
  //     });

  //     setChatHistory((prev) => prev.filter((c) => c._id !== id));

  //     if (chatId === id) {
  //       setChatId(null);
  //       setMessages([]);
  //     }

  //     setMenuVisible(false);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  // // ---------------- RENAME CHAT ----------------
  // const renameChat = async () => {
  //   if (!selectedChat) return;

  //   setChatHistory((prev) =>
  //     prev.map((chat) =>
  //       chat._id === selectedChat._id
  //         ? { ...chat, title: renameText }
  //         : chat
  //     )
  //   );

  //   setRenameVisible(false);
  //   setMenuVisible(false);
  // };
//////////////////////////////
/////////////////////
////////////////////////////
//////////////
////////////////////////////////
useEffect(() => {
  loadChats();
}, []);

const loadChats = async () => {
  try {
    const res = await fetch(`${BASE_URL}/list`, {
      headers: await getHeaders(),
    });

    const data = await res.json();

    console.log("📚 chats:", data);

    setChatHistory(data);

  } catch (err) {
    console.log("Load chats error:", err);
  }
};


const createChat = async () => {
  try {
    const res = await fetch(`${BASE_URL}/create`, {
      method: "POST",
      headers: await getHeaders(),
      body: JSON.stringify({ title: "New Chat" }),
    });

    const data = await res.json();

    const newChat = {
      id: data.chatId,   // ✅ FIXED
      title: "New Chat",
    };

    setChatHistory((prev) => [newChat, ...prev]);

    setChatId(data.chatId); // ✅ FIXED
    setMessages([]);
    setSidebarOpen(false);

    return data.chatId; // ✅ FIXED
  } catch (err) {
    console.log(err);
  }
};


const openChat = async (id) => {
  setChatId(id);

  const res = await fetch(`${BASE_URL}/messages/${id}`, {
    headers: await getHeaders(),
  });

  const data = await res.json();

  setMessages(data);
};


const sendMessage = async () => {
  if (!input.trim()) return;

  const text = input;
  setInput("");

  let id = chatId;

  // create chat if missing
  if (!id) {
    id = await createChat();
  }

  if (!id) {
    console.log("❌ chatId still missing");
    return;
  }

  // optimistic UI
  setMessages((prev) => [...prev, { role: "user", text }]);

  try {
    setLoading(true);

    console.log("📤 Sending message:", { chatId: id, text });

    const res = await fetch(`${BASE_URL}/message`, {
      method: "POST",
      headers: await getHeaders(),
      body: JSON.stringify({
        chatId: id,   // ✅ FIXED
        text,
      }),
    });

    const data = await res.json();

    console.log("📥 Response:", data);

    setMessages((prev) => [
      ...prev,
      // {
      //   role: "assistant",
      //   text: data.reply || "Temporary AI reply",
      // },
      {
        role: "assistant",
        text: data.reply,
        show_support: data.show_support ?? false,
        helplines: data.helplines ?? []
      },
    ]);

    setChatHistory((prev) =>
      prev.map((chat) =>
        chat.id === id // ✅ FIXED (_id → id)
          ? {
              ...chat,
              title:
                chat.title === "New Chat"
                  ? text.slice(0, 25)
                  : chat.title,
            }
          : chat
      )
    );
  } catch (err) {
    console.log(err);
    Alert.alert("Error", "Failed to send message");
  } finally {
    setLoading(false);
  }
};

const deleteChat = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/delete/${id}`, {
      method: "DELETE",
      headers: await getHeaders(),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Delete failed");
    }

    // remove from UI
    setChatHistory((prev) => prev.filter((c) => c.id !== id));

    // reset active chat if deleted
    if (chatId === id) {
      setChatId(null);
      setMessages([]);
    }

    setMenuVisible(false);
  } catch (err) {
    console.log("Delete error:", err);
  }
};

const renameChat = async () => {
  if (!selectedChat?.id) {
    console.log("❌ Missing selectedChat.id");
    return;
  }

  if (!renameText?.trim()) {
    console.log("❌ Missing renameText");
    return;
  }

  console.log("🚀 Sending rename request");

  try {
    const payload = {
      chatId: selectedChat.id,
      title: renameText.trim(),
    };

    console.log("📤 payload:", payload);

    const res = await fetch(`${BASE_URL}/rename`, {
      method: "POST",
      headers: {
        ...(await getHeaders()),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    console.log("📡 status:", res.status);

    const data = await res.json();
    console.log("📥 response:", data);

    if (!res.ok) {
      throw new Error(data.error || "Rename failed");
    }

    setChatHistory((prev) =>
      prev.map((chat) =>
        chat.id === selectedChat.id
          ? { ...chat, title: data.title }
          : chat
      )
    );

    setRenameVisible(false);
    setMenuVisible(false);

  } catch (err) {
    console.log("❌ Rename error:", err);
  }
};

/////////////////
//////////////////////////
////////////////
///////////////////////
  // ---------------- LONG PRESS ----------------
  const openMenu = (chat: Chat) => {
    setSelectedChat(chat);
    setRenameText(chat.title);
    setMenuVisible(true);
  };
const currentChatTitle =
  chatHistory.find((c) => c.id === chatId || c._id === chatId)?.title;
  // ---------------- UI ----------------
//   return (
//   <SafeAreaView style={styles.container}>
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//       keyboardVerticalOffset={50}
//     >
//       {/* HEADER */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => setSidebarOpen(!sidebarOpen)}>
//           <Feather name="menu" size={26} color="#59332d" />
//         </TouchableOpacity>

//         <Text style={styles.headerTitle}>
//           {currentChatTitle || "Melda AI"}
//         </Text>

//         <TouchableOpacity onPress={createChat}>
//           <Feather name="edit" size={22} color="#59332d" />
//           <Text style={styles.newChatTextIcon}>New Chat</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={{ flex: 1, flexDirection: "row" }}>

//         {/* SIDEBAR */}
//         {sidebarOpen && (
//           <View style={styles.sidebar}>
//             <TouchableOpacity style={styles.newChatBtn} onPress={createChat}>
//               <Feather name="plus" size={18} color="#fff" />
//               <Text style={styles.newChatText}>New Chat</Text>
//             </TouchableOpacity>

//             <FlatList
//               data={chatHistory}
//               keyExtractor={(item) => item.id}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   onPress={() => openChat(item.id)}
//                   onLongPress={() => openMenu(item)}
//                   style={[
//                     styles.chatItem,
//                     chatId === item.id && styles.activeChat,
//                   ]}
//                 >
//                   <Feather name="message-circle" size={16} color="#59332d" />

//                   <Text numberOfLines={1} style={styles.chatTitle}>
//                     {item.title}
//                   </Text>
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         )}

//         {/* CHAT AREA */}
//         <View style={styles.chatArea}>
//           <FlatList
//             data={messages}
//             keyExtractor={(_, index) => index.toString()}
//             contentContainerStyle={{
//               padding: 15,
//               paddingBottom: 100,
//             }}
//             renderItem={({ item }) => (
//               <View
//                 style={[
//                   styles.msg,
//                   item.role === "user" ? styles.userMsg : styles.botMsg,
//                 ]}
//               >
//                 <Text
//                   style={{
//                     color: item.role === "user" ? "#fff" : "#59332d",
//                     fontSize: 15,
//                     lineHeight: 22,
//                     letterSpacing: 0.3,
//                   }}
//                 >
//                   {item.text}
//                 </Text>
//               </View>
//             )}
//           />

//           {/* INPUT */}
//           <View style={styles.inputWrapper}>
//             <TextInput
//               value={input}
//               onChangeText={setInput}
//               placeholder="Message Melda..."
//               placeholderTextColor="#8a6f5a"
//               multiline
//               style={styles.input}
//             />

//             <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
//               <Feather name="send" size={18} color="#fff" />
//             </TouchableOpacity>
//           </View>

//           {loading && (
//             <Text style={styles.loading}>Melda is thinking...</Text>
//           )}
//         </View>
//       </View>

//       {/* MENU */}
//       <Modal transparent visible={menuVisible} animationType="fade">
//         <Pressable
//           style={styles.modalBg}
//           onPress={() => setMenuVisible(false)}
//         >
//           <View style={styles.menuBox}>
//             <TouchableOpacity
//               style={styles.menuItem}
//               onPress={() => setRenameVisible(true)}
//             >
//               <Feather name="edit-2" size={18} color="#59332d" />
//               <Text style={styles.menuText}>Rename</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.menuItem}
//               onPress={() =>
//                 selectedChat && deleteChat(selectedChat.id)
//               }
//             >
//               <Feather name="trash-2" size={18} color="red" />
//               <Text style={[styles.menuText, { color: "red" }]}>
//                 Delete
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </Pressable>
//       </Modal>

//       {/* RENAME MODAL */}
//       <Modal transparent visible={renameVisible} animationType="slide">
//         <View style={styles.modalBg}>
//           <View style={styles.renameBox}>
//             <Text style={styles.renameTitle}>Rename Chat</Text>

//             <TextInput
//               value={renameText}
//               onChangeText={setRenameText}
//               style={styles.renameInput}
//             />

//             <TouchableOpacity style={styles.renameBtn} onPress={renameChat}>
//               <Text style={{ color: "#fff", fontWeight: "700" }}>
//                 Save
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </KeyboardAvoidingView>
//   </SafeAreaView>
// );



 return (
  <SafeAreaView style={styles.container}>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={50}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSidebarOpen(!sidebarOpen)}>
          <Feather name="menu" size={26} color="#59332d" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {currentChatTitle || "Melda AI"}
        </Text>

        <TouchableOpacity onPress={createChat}>
          <Feather name="edit" size={22} color="#59332d" />
          <Text style={styles.newChatTextIcon}>New Chat</Text>
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1, flexDirection: "row" }}>

        {/* SIDEBAR */}
        {sidebarOpen && (
          <View style={styles.sidebar}>
            <TouchableOpacity style={styles.newChatBtn} onPress={createChat}>
              <Feather name="plus" size={18} color="#fff" />
              <Text style={styles.newChatText}>New Chat</Text>
            </TouchableOpacity>

            <FlatList
              data={chatHistory}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => openChat(item.id)}
                  onLongPress={() => openMenu(item)}
                  style={[
                    styles.chatItem,
                    chatId === item.id && styles.activeChat,
                  ]}
                >
                  <Feather name="message-circle" size={16} color="#59332d" />

                  <Text numberOfLines={1} style={styles.chatTitle}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {/* CHAT AREA */}
        <View style={styles.chatArea}>
          <FlatList
            data={messages}
            keyExtractor={(_, index) => index.toString()}
            contentContainerStyle={{
              padding: 15,
              paddingBottom: 100,
            }}
           renderItem={({ item }) => (
  <View
    style={[
      styles.msg,
      item.role === "user" ? styles.userMsg : styles.botMsg,
    ]}
  >
    {/* MESSAGE TEXT */}
    <Text
      style={{
        color: item.role === "user" ? "#fff" : "#59332d",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0.3,
      }}
    >
      {item.text}
    </Text>

    {/* ✅ SUPPORT UI INSIDE SAME BUBBLE */}
    {item.show_support && (
  <View
    style={{
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: item.role === "user" ? "#ffffff30" : "#e6c59d",
    }}
  >
    <Text
      style={{
        fontWeight: "800",
        color: "#B77466",   // your theme primary
        marginBottom: 8,
        fontSize: 14,
      }}
    >
      💛 Support available right now
    </Text>

    {item.helplines?.map((h, i) => (
      <TouchableOpacity
        key={i}
        onPress={() => Linking.openURL(`tel:${h.number}`)}
        style={{
          marginTop: 8,
          backgroundColor: "#fff",
          padding: 10,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#e6c59d",
        }}
      >
        <Text
          style={{
            color: "#59332d",
            fontWeight: "700",
          }}
        >
          📞 {h.name}
        </Text>

        <Text
          style={{
            color: "#8a6f5a",
            marginTop: 2,
            fontSize: 13,
          }}
        >
          Tap to call: {h.number}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
)}
  </View>
)}
          />

          {/* INPUT */}
          <View style={styles.inputWrapper}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Message Melda..."
              placeholderTextColor="#8a6f5a"
              multiline
              style={styles.input}
            />

            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
              <Feather name="send" size={18} color="#fff" />
            </TouchableOpacity>
          </View>

          {loading && (
            <Text style={styles.loading}>Melda is thinking...</Text>
          )}
        </View>
      </View>

      {/* MENU */}
      <Modal transparent visible={menuVisible} animationType="fade">
        <Pressable
          style={styles.modalBg}
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.menuBox}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => setRenameVisible(true)}
            >
              <Feather name="edit-2" size={18} color="#59332d" />
              <Text style={styles.menuText}>Rename</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() =>
                selectedChat && deleteChat(selectedChat.id)
              }
            >
              <Feather name="trash-2" size={18} color="red" />
              <Text style={[styles.menuText, { color: "red" }]}>
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>

      {/* RENAME MODAL */}
      <Modal transparent visible={renameVisible} animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.renameBox}>
            <Text style={styles.renameTitle}>Rename Chat</Text>

            <TextInput
              value={renameText}
              onChangeText={setRenameText}
              style={styles.renameInput}
            />

            <TouchableOpacity style={styles.renameBtn} onPress={renameChat}>
              <Text style={{ color: "#fff", fontWeight: "700" }}>
                Save
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  </SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0D9B5",
  },

  header: {
    height: 60,
    backgroundColor: "#F0D9B5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#e4cda8",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#59332d",
  },

  sidebar: {
    width: 240,
    backgroundColor: "#f7e6cb",
    padding: 12,
    borderRightWidth: 1,
    borderRightColor: "#e5c79e",
  },

  newChatBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#B77466",
    padding: 12,
    borderRadius: 14,
    marginBottom: 15,
    gap: 8,
  },

  newChatText: {
    color: "#fff",
    fontWeight: "700",
  },

  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },

  activeChat: {
    backgroundColor: "#ead0ac",
  },

  chatTitle: {
    color: "#59332d",
    flex: 1,
  },

  chatArea: {
    flex: 1,
  },

msg: {
  maxWidth: "98%",   // 👈 slightly wider (was 82%)
  padding: 16,       // 👈 more breathing space
  borderRadius: 18,
  marginBottom: 12,
},

  userMsg: {
  alignSelf: "flex-end",
  backgroundColor: "#B77466",
  borderBottomRightRadius: 4,
  maxWidth: "88%",
},

 botMsg: {
  alignSelf: "flex-start",
  backgroundColor: "#fff3e6",
  borderBottomLeftRadius: 4,
  maxWidth: "90%",   // 👈 AI bubbles wider
},
inputWrapper: {
  flexDirection: "row",
  alignItems: "flex-end",
  backgroundColor: "#fff3e6",
  borderRadius: 22,
  paddingHorizontal: 12,
  paddingVertical: 8,
  borderWidth: 1,
  borderColor: "#e6c59d",
  marginHorizontal: 10,
  marginTop: 6,
  marginBottom: Platform.OS === "ios" ? 2 : 0,
},

input: {
  flex: 1,
  maxHeight: 120,
  fontSize: 17,        // 👈 increase from 16
  color: "#59332d",
  paddingVertical: 2,  // 👈 better spacing
  letterSpacing: 0.2,
},

  sendBtn: {
    backgroundColor: "#B77466",
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  loading: {
    textAlign: "center",
    marginBottom: 75,
    color: "#8a6f5a",
  },

  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  menuBox: {
    width: 220,
    backgroundColor: "#fff3e6",
    borderRadius: 18,
    padding: 10,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
  },

  menuText: {
    fontSize: 16,
    color: "#59332d",
    fontWeight: "600",
  },

  renameBox: {
    width: "85%",
    backgroundColor: "#fff3e6",
    padding: 20,
    borderRadius: 18,
  },

  renameTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#59332d",
    marginBottom: 15,
  },

  renameInput: {
    borderWidth: 1,
    borderColor: "#dcb88f",
    borderRadius: 12,
    padding: 12,
    color: "#59332d",
    backgroundColor: "#fff",
  },

  renameBtn: {
    marginTop: 15,
    backgroundColor: "#B77466",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  newChatTextIcon:{
    color: "#59281e",
  }
});