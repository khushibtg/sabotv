import React, { useState } from "react";
import {
    ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import Sidebar from "../component/Sidebar";

export default function MyAccount() {
    const [activeIndex, setActiveIndex] = useState(null);
    const [cardFocus, setCardFocus] = useState(false);
  const user = {
    name: "User1",
    id: "ID: SABO12345",
    image: "https://i.pravatar.cc/100?img=3",
  };

  const settingsData = [
  { icon: "", label: "Profile", color: "#444" },
  { icon: "🔔", label: "Notifications", color: "#FFD54F" },
  { icon: "🔒", label: "Privacy", color: "#FF7043" },
  { icon: "💳", label: "Payments", color: "#4FC3F7" },
  { icon: "🌐", label: "Language", color: "#81C784" },
  { icon: "📺", label: "Devices", color: "#BA68C8" },
  { icon: "⚙️", label: "Preferences", color: "#90A4AE" },
  { icon: "❓", label: "Help", color: "#F06292" },
];

  return (
    <View style={styles.container}>
      <ScrollView>
      {/* SIDEBAR */}
      <Sidebar />

      {/* PAGE */}
      <View style={styles.page}>
        <Text style={styles.title}>My Account</Text>

        {/* 🔥 ACCOUNT CARD */}
        <View
  style={[
    styles.card,
    { borderColor: cardFocus ? "#fff" : "#111" },
  ]}
>
  <View style={styles.left}>
    <Image source={{ uri: user.image }} style={styles.avatar} />

    <View>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.id}>{user.id}</Text>
    </View>
  </View>

  <TouchableOpacity
    style={styles.editBtn}
    onPressIn={() => setCardFocus(true)}
    onPressOut={() => setCardFocus(false)}
    onFocus={() => setCardFocus(true)}   // TV support
    onBlur={() => setCardFocus(false)}
  >
    <Text style={styles.editText}>Edit</Text>
  </TouchableOpacity>
</View>

        {/* SETTINGS */}
        <View style={styles.settings}>
          <Text style={styles.settingsTitle}>Settings</Text>
        </View>
      </View>

    <View style={styles.grid}>
  {settingsData.map((item, index) => {
    const [focused, setFocused] = useState(false);

    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.box,
            { borderColor: activeIndex === index ? "#fff" : "#111" },
  ]}
         onPressIn={() => setActiveIndex(index)}
         onPressOut={() => setActiveIndex(null)}
         onFocus={() => setActiveIndex(index)}
         onBlur={() => setActiveIndex(null)}>
        {/* 🔥 ICON CIRCLE */}
        <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
          <Text style={styles.boxIcon}>{item.icon}</Text>
        </View>

        <Text style={styles.boxText}>{item.label}</Text>
      </TouchableOpacity>
    );
  })}
</View>
</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  page: {
    marginLeft: 90, // sidebar space
    paddingTop: 30,
    paddingHorizontal: 20,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 900,
  },

  /* 🔥 CARD */
  card: {
    width: "80%",
    backgroundColor: "#111",
    borderRadius: 15,
    padding: 20,
    borderWidth: 2,
    borderColor: "#111",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  /* LEFT */
  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "#fff",
    marginRight: 20,
  },

  name: {
    color: "#fff",
    fontSize: 18,
  },

  id: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 4,
  },

  /* BUTTON */
  editBtn: {
    borderWidth: 1,
    borderColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },

  editText: {
    color: "#fff",
  },

  /* SETTINGS */
  settings: {
    marginTop: 40,
  },

  settingsTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  grid: {
    marginLeft: 110, // sidebar space
    marginRight: 20,
  marginTop: 20,
  flexDirection: "row",
  flexWrap: "wrap",
},
box: {
  width: "18%",
  aspectRatio: 1,
  marginHorizontal: 6,  // 👈 controls spacing between boxes
  marginBottom: 20,
  borderWidth: 2,
  borderColor: "#111",
  backgroundColor: "#111",
  borderRadius: 15,
  justifyContent: "center",
  alignItems: "center",
},

boxIcon: {
  fontSize: 24,
},

boxText: {
  color: "#fff",
  marginTop: 10,
},
iconCircle: {
  width: 60,
  height: 60,
  borderRadius: 30,
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 8,
},

});