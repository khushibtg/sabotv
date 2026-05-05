import { Image, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";

export default function MovieCard({ item }: any) {
  const [focused, setFocused] = useState(false);

  return (
    <TouchableOpacity
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={[
        styles.container,
        { transform: [{ scale: focused ? 1.1 : 1 }] },
      ]}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 8 },
  image: {
    width: 140,
    height: 200,
    borderRadius: 8,
  },
});