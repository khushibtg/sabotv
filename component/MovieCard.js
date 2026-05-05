// import React from 'react';
// import { Pressable, Image, StyleSheet } from 'react-native';

// export default function MovieCard({ item, onPress }) {
//   return (
//     <Pressable
//       onPress={onPress}
//       style={({ focused }) => [
//         styles.card,
//         focused && styles.focused,
//       ]}
//     >
//       <Image source={{ uri: item.image }} style={styles.image} />
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   card: { marginHorizontal: 10 },
//   focused: { transform: [{ scale: 1.1 }] },
//   image: { width: 180, height: 250, borderRadius: 8 },
// });

import React, { useRef } from "react";
import {
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

export default function MovieCard() {
  const scrollRef = useRef(null);

  const bottomMovies = [
    "https://i.pinimg.com/736x/21/d6/21/21d62106e83e8bddfa41024dfc195356.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaf64ASrPL9mXrlrwRGm9AJccwwZy8_Fk4RDwxz4F2ig&s",
    "https://www.shutterstock.com/image-photo/create-me-titanic-movie-poster-260nw-2753019101.jpg",
    "https://m.media-amazon.com/images/M/MV5BMmEzMzM1OGMtMDVkYS00NGMwLTgyNzAtZjgyNWU4NTlhZDc4XkEyXkFqcGc@._V1_.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMYSDk944u5rKsHKgJLaIKYbYHvG3Q4aHG8g&s",
    "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Dune_%282021_film%29.jpg/250px-Dune_%282021_film%29.jpg",
    "https://i.pinimg.com/736x/21/d6/21/21d62106e83e8bddfa41024dfc195356.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaf64ASrPL9mXrlrwRGm9AJccwwZy8_Fk4RDwxz4F2ig&s",
  ];

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollTo({
      x: direction === "left" ? -300 : 300,
      animated: true,
    });
  };

  return (
    <View style={styles.wrapper}>
      {/* ◀ LEFT BUTTON */}
      <TouchableOpacity
        style={styles.leftBtn}
        onPress={() => scroll("left")}
      >
        <Text style={styles.arrow}>◀</Text>
      </TouchableOpacity>

      {/* MOVIE ROW */}
      <ScrollView
        horizontal
        ref={scrollRef}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {bottomMovies.map((img, i) => (
          <TouchableOpacity key={i} activeOpacity={0.8}>
            <Image source={{ uri: img }} style={styles.movie} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ▶ RIGHT BUTTON */}
      <TouchableOpacity
        style={styles.rightBtn}
        onPress={() => scroll("right")}
      >
        <Text style={styles.arrow}>▶</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
  },

  row: {
    paddingLeft: 70,
    gap: 10,
  },

  movie: {
    width: 200,
    height: 300,
    borderRadius: 10,
    marginRight: 10,
  },

  /* LEFT BUTTON */
  leftBtn: {
    position: "absolute",
    left: 70,
    top: "40%",
    zIndex: 5,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
    borderRadius: 5,
  },

  /* RIGHT BUTTON */
  rightBtn: {
    position: "absolute",
    right: 10,
    top: "40%",
    zIndex: 5,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
    borderRadius: 5,
  },

  arrow: {
    color: "#fff",
    fontSize: 18,
  },
});