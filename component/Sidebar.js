import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { useRouter } from "expo-router";

export default function Sidebar() {
  const router = useRouter();

  const [active, setActive] = useState(3);
  const [expanded, setExpanded] = useState(false);

  const widthAnim = useState(new Animated.Value(70))[0];

  const toggleExpand = () => {
    setExpanded(true);
    Animated.timing(widthAnim, {
      toValue: 220,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const menu = [
    { icon: "👤", type: "profile", route: "/profile" },
    { label: "Subscribe", icon: "👑" },
    { label: "Search", icon: "🔍" },
    { label: "Home", icon: "🏠", route: "/home" },
    { label: "Live TV", icon: "📺" },
    { label: "Sports", icon: "🔥" },
    { label: "My OTTs", icon: "🎬", route: "/ottplayapp" },
    { label: "Watchlist", icon: "➕" },
    { label: "Settings", icon: "⚙️" , route: "/setting"},
  ];

  return (
    <Animated.View style={[styles.sidebar, { width: widthAnim }]}>
      {menu.map((item, i) => (
        <TouchableOpacity
          key={i}
          onPress={() => {
            setActive(i);
            toggleExpand();

            if (item.route) {
              router.push(item.route);
            }
          }}
          style={[
            styles.item,
            active === i && styles.active,
            { justifyContent: expanded ? "flex-start" : "center" },
          ]}
        >
          {/* PROFILE IMAGE */}
          {item.type === "profile" ? (
            <Image
              source={{ uri: "https://i.pravatar.cc/100?img=1" }}
              style={styles.avatar}
            />
          ) : (
            <Text
              style={[
                styles.icon,
                active === i && styles.iconActive,
              ]}
            >
              {item.icon}
            </Text>
          )}

          {/* LABEL */}
          {expanded && item.label && (
            <Text
              style={[
                styles.label,
                active === i && styles.iconActive,
              ]}
            >
              {item.label}
            </Text>
          )}
        </TouchableOpacity>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    position: "absolute",
    left: 0,
    top: 0,
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.95)",
    paddingTop: 40,
    zIndex: 100, // 🔥 FIX overlap issue
  },

  item: {
    height: 55,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderRadius: 30,
    marginVertical: -3,
  },

  active: {
    backgroundColor: "#fff",
  },

  icon: {
    fontSize: 20,
    width: 30,
    textAlign: "center",
    color: "#fff",
  },

  iconActive: {
    color: "#000",
  },

  label: {
    fontSize: 15,
    color: "#fff",
    marginLeft: 10,
  },

  avatar: {
    width: 30,
    height: 30,
    borderRadius: 20,
    marginBottom: 60,
  },
});