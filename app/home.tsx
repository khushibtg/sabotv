import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { useEffect, useState } from "react";
import Sidebar from "../component/Sidebar";
import AppCircle from "../component/AppCircle";

export default function Home() {
  const heroData = [
    {
      image:
        "https://cdn.mos.cms.futurecdn.net/2NBcYamXxLpvA77ciPfKZW-970-80.jpg.webp",
      title: "BATSMAN",
      desc: "A legendary battle between two iconic monsters.",
      line1: "English • 2020 • U/A 12+ • 2h 30m",
      line2: "Movie • Action • Adventure",
    },
  ];

  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = heroData[currentHero];

  return (
    <View style={styles.container}>
      
      {/* SIDEBAR */}
      <Sidebar />

      {/* HERO FULL SCREEN */}
      <ImageBackground source={{ uri: current.image }} style={styles.hero}>
        
        {/* 🔥 CINEMATIC OVERLAY */}
        <View style={styles.overlay} />

        {/* 🔥 TITLE + CONTENT */}
        <View style={styles.content}>
          <Text style={styles.title}>{current.title}</Text>

          <Text style={styles.desc}>{current.desc}</Text>

          <Text style={styles.meta}>{current.line1}</Text>
          <Text style={styles.meta}>{current.line2}</Text>

          {/* INFO BUTTON */}
          <View style={styles.infoBox}>
            <Text style={styles.info}>i</Text>
          </View>
          <Text style={styles.infoText}>More Info</Text>
        </View>

        {/* 🔥 OTT APPS SECTION (BOTTOM OVERLAY) */}
        <View style={styles.appSection}>
          <Text style={styles.appTitle}>OTTplay Apps</Text>
          <AppCircle />
        </View>

      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  /* 🔥 FULL SCREEN HERO */
  hero: {
    flex: 1,
  },

  /* 🔥 NETFLIX STYLE GRADIENT */
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.85)",
  },

  /* 🔥 LEFT CONTENT */
  content: {
    position: "absolute",
    left: 100,  // 👈 spacing from sidebar
    top: 80,
    width: 500,
  },

  title: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "900",
  },

  desc: {
    color: "#ddd",
    marginTop: 10,
  },

  meta: {
    color: "#bbb",
    marginTop: 8,
  },

  /* 🔥 INFO BUTTON */
  infoBox: {
    marginTop: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  info: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  infoText: {
    color: "#fff",
    marginTop: 5,
    fontSize: 12,
  },

  /* 🔥 OTT APPS (BOTTOM OVERLAY) */
  appSection: {
    position: "absolute",
    bottom: 0,
    left: 80,  // 👈 adjust for sidebar
    right: 0,
    padding: 20,

    backgroundColor: "rgba(0,0,0,0.9)",
  },

  appTitle: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 10,
  },
});