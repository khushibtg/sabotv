import {
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Sidebar() {
  const router = useRouter();

  const [active, setActive] = useState(2);
  const [expanded, setExpanded] = useState(false);

  const widthAnim = useState(new Animated.Value(75))[0];

  const toggleExpand = () => {
    setExpanded(true);

    Animated.timing(widthAnim, {
      toValue: 250,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const menu = [
  {
    label: "Subscribe",
    iconLib: MaterialIcons,
    iconName: "subscriptions",
  },
  {
    label: "Search",
    iconLib: Feather,
    iconName: "search",
  },
  {
    label: "Home",
    iconLib: Feather,
    iconName: "home",
    route: "/home",
  },
  {
    label: "Live TV",
    iconLib: Ionicons,
    iconName: "tv-outline",
  },
  {
    label: "Sports",
    iconLib: FontAwesome5,
    iconName: "fire",
  },
  {
    label: "My OTTs",
    iconLib: MaterialIcons,
    iconName: "apps",
    route: "/ottplayapp",
  },
  {
    label: "Watchlist",
    iconLib: Ionicons,
    iconName: "add-circle-outline",
  },
];

  return (
    <Animated.View style={[styles.sidebar, { width: widthAnim }]}>
      
      {/* PROFILE SECTION */}
      <TouchableOpacity
        onPress={() => {
          toggleExpand();
          router.push("/profile");
        }}
        style={styles.profileContainer}
      >
        <Image
          source={{ uri: "https://i.pravatar.cc/100?img=12" }}
          style={styles.avatar}
        />

        {expanded && (
          <View style={styles.profileTextContainer}>
            <Text style={styles.userName}>User 1</Text>

            <Text style={styles.familyMode}>Family Mode</Text>

            <Text style={styles.switchProfile}>Switch Profile</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* MENU */}
      <View style={styles.menuContainer}>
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
              {
                justifyContent: expanded ? "flex-start" : "center",
              },
            ]}
          >
            <View style={styles.iconContainer}>{item.icon}</View>

            {expanded && (
              <Text
                style={[
                  styles.label,
                  active === i && styles.labelActive,
                ]}
              >
                {item.label}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* SETTINGS BOTTOM */}
      <TouchableOpacity
        onPress={() => router.push("/setting")}
        style={styles.settingsButton}
      >
        <Ionicons name="settings-outline" size={22} color="#fff" />

        {expanded && <Text style={styles.settingsText}>Settings</Text>}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    position: "absolute",
    left: 0,
    top: 0,
    height: "100%",
    backgroundColor: "#0f0f0f",
    paddingHorizontal: 5,
    zIndex: 100,
  },

  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 35,
    paddingHorizontal: 10,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
  },

  profileTextContainer: {
    marginLeft: 12,
  },

  userName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  familyMode: {
    color: "#aaa",
    fontSize: 13,
  },

  switchProfile: {
    color: "#fff",
    fontSize: 13,
    marginTop: 4,
  },

  menuContainer: {
    flex: 1,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    height: 38,
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 8,
  },

  active: {
    backgroundColor: "#fff",
  },

  iconContainer: {
    width: 28,
    alignItems: "center",
  },

  
  
  label: {
    color: "#fff",
    fontSize: 15,
    marginLeft: 15,
    fontWeight: "500",
  },

  labelActive: {
    color: "#000",
  },

  settingsButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 18,
   
  },

  settingsText: {
    color: "#fff",
    marginLeft: 15,
    fontSize: 15,
    fontWeight: "500",
  },
});