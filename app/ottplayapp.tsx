import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import Sidebar from "../component/Sidebar";

export default function Partners() {
    const [activeIndex, setActiveIndex] = useState(null);
  const apps = [
    {
      name: "Netflix",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg",
    },
    {
      name: "YouTube",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png",
    },
    {
      name: "Prime",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png",
    },
    {
      name: "Hotstar",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg",
    },
    {
      name: "SonyLiv",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/1/13/SonyLIV_logo.svg",
    },
    {
      name: "Zee5",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/6/6b/ZEE5_logo.svg",
    },
    {
      name: "Apple TV",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    {
      name: "HBO",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg",
    },
    {
      name: "MX Player",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/6/60/MX_Player_logo.svg",
    },
  ];

  return (
    <View style={styles.container}>
      <Sidebar />

      <View style={styles.page}>

        <View style={styles.banner}>
         <Text style={styles.bannerText}>OTTplay</Text>
        </View>
        {/* TITLE */}
        <Text style={styles.title}>OTTplay Partners</Text>

        {/* GRID */}
        <View style={styles.grid}>
  {apps.map((app, index) => (
    <TouchableOpacity
      key={index}
      style={[
        styles.card,
        activeIndex === index && styles.activeCard,
      ]}
      onPressIn={() => setActiveIndex(index)}
      onPressOut={() => setActiveIndex(null)}
      onFocus={() => setActiveIndex(index)}   // TV
      onBlur={() => setActiveIndex(null)}
    >
      <View style={styles.circle}>
        <Image source={{ uri: app.image }} style={styles.logo} />
      </View>

      <Text style={styles.name}>{app.name}</Text>
    </TouchableOpacity>
  ))}
</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  page: {
    marginLeft: 110,
    paddingTop: 30,
    paddingHorizontal: 20,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    marginBottom: 30,
  },

  /* 🔥 GRID LAYOUT */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
  },

  /* 🔥 CARD */
  card: {
  width: 120,
  alignItems: "center",
  marginRight: 25,
  marginBottom: 30,
  transform: [{ scale: 1 }],
},

  /* 🔥 CIRCLE ICON */
 circle: {
  width: 100,
  height: 100,
  borderRadius: 50,
  backgroundColor: "#111",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",

  shadowColor: "#fff",
  shadowOpacity: 0.3,
  shadowRadius: 10,
  elevation: 10,
},

 logo: {
  width: "70%",
  height: "70%",
  resizeMode: "contain",   // 👈 fills full circle
},

  name: {
    color: "#fff",
    marginTop: 10,
    fontSize: 14,
  },
  banner: {
  width: "95%",
  height: 70,
  backgroundColor: "#111",
  borderRadius: 12,
  justifyContent: "center",
  paddingHorizontal: 20,
  marginBottom: 20,
},

bannerText: {
  color: "#fff",
  fontSize: 20,
  fontWeight: "bold",
},
activeCard: {
  transform: [{ scale: 1.2 }],
},
});