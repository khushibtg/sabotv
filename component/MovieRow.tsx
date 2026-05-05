import { View, Text, FlatList, StyleSheet } from "react-native";
import MovieCard from "./MovieCard";

export default function MovieRow({ title, data }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <FlatList
        horizontal
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MovieCard item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 15 },
  title: {
    color: "#fff",
    fontSize: 18,
    marginLeft: 10,
    marginBottom: 10,
  },
});