import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={{
        uri: "https://cdn.mos.cms.futurecdn.net/2NBcYamXxLpvA77ciPfKZW-970-80.jpg.webp",
      }}
      style={styles.container}
    >
      {/* DARK OVERLAY */}
      <View style={styles.overlay} />

      {/* LEFT SIDEBAR */}
      <View style={styles.sidebar}>
        <Text style={styles.logo}>SABOTV</Text>
        <Text style={styles.heading}>Who’s watching?</Text>

        {/* PROFILE 1 */}
        <TouchableOpacity
          style={styles.profile}
          onPress={() => router.push("/home")}
        >
          <Image
            source={{ uri: "https://i.pravatar.cc/100?img=3" }}
            style={styles.avatar}
          />
          <Text style={styles.name}>Viewer</Text>
        </TouchableOpacity>

        {/* PROFILE 2 */}
        <TouchableOpacity style={styles.profile}
        onPress={() => router.push("/home")}>
          <Image
            source={{ uri: "https://i.pravatar.cc/100?img=12" }}
            style={styles.avatar}
          />
          <Text style={styles.name}>User2</Text>
        </TouchableOpacity>

        {/* ADD BUTTON */}
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.plus}>+</Text>
        </TouchableOpacity>
      </View>

      {/* RIGHT HERO TEXT */}
      <View style={styles.heroText}>
        <Text style={styles.title}>BATSMANS</Text>
        <Text style={styles.subtitle}>NEW SEASON</Text>

        <Text style={styles.meta}>
          Show • Adventure • Thriller • Action • Drama
        </Text>

        <Text style={styles.meta}>
          ⭐ 8.7 • English • 18+ • 2020
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  /* DARK GRADIENT EFFECT */
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.75)",
  },

  /* LEFT SIDEBAR */
  sidebar: {
    position: "absolute",
    left: 100,
    top: 80,
  },

  logo: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  heading: {
    color: "#fff",
    fontSize: 15,
    marginBottom: 20,
  },

  profile: {
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "#fff",
  },

  name: {
    color: "#fff",
    marginTop: 6,
  },

  addBtn: {
    marginTop: 20,
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: "#aaa",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 25,
  },

  plus: {
    color: "#fff",
    fontSize: 30,
  },

  /* RIGHT SIDE HERO TEXT */
  heroText: {
    position: "absolute",
    right: 150,
    bottom: 120,
    alignItems: "flex-end",
  },

  title: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#ddd",
    fontSize: 16,
    marginBottom: 10,
  },

  meta: {
    color: "#bbb",
    fontSize: 12,
    marginTop: 4,
  },
});