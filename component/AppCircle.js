// component/AppCircle.js
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  Modal,
} from "react-native";

export default function AppCircle() {
  const [apps, setApps] = useState([
    {
      name: "Netflix",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKBhwWT_lkLxqE389PVpukWurM-fT4vMdqBA&s",
    },
    {
      name: "YouTube",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png",
    },
    {
      name: "Prime",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXCo6TOTxF3_Dq8lkYXJuVE0UpWCZ5OKJ0gX_gjEX_bw&s",
    },
    {
      name: "Hotstar",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUwZLjtVEff5uUKctjAG3XLE6ewVwZDsbP6g&s",
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState("");
  const [newImage, setNewImage] = useState("");

  const addApp = () => {
    if (newName && newImage) {
      setApps([...apps, { name: newName, image: newImage }]);
      setModalVisible(false);
      setNewName("");
      setNewImage("");
    } else {
      Alert.alert("Error", "Please enter name & image URL");
    }
  };

  return (
    <View>
      {/* APP LIST */}
      <View style={styles.appsContainer}>
        {apps.map((app, i) => (
          <TouchableOpacity key={i} style={styles.appItem}>
            <Image source={{ uri: app.image }} style={styles.appCircle} />
            <Text style={styles.appName}>{app.name}</Text>
          </TouchableOpacity>
        ))}

        {/* ADD BUTTON */}
        <TouchableOpacity
          style={styles.appItem}
          onPress={() => setModalVisible(true)}
        >
          <View style={styles.addCircle}>
            <Text style={{ color: "#fff", fontSize: 30 }}>+</Text>
          </View>
          <Text style={styles.appName}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* 🔥 ADD APP MODAL */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalBox}>
            <Text style={{ color: "#fff", marginBottom: 10 }}>
              Add New App
            </Text>

            <TextInput
              placeholder="App Name"
              placeholderTextColor="#aaa"
              style={styles.input}
              value={newName}
              onChangeText={setNewName}
            />

            <TextInput
              placeholder="Image URL"
              placeholderTextColor="#aaa"
              style={styles.input}
              value={newImage}
              onChangeText={setNewImage}
            />

            <TouchableOpacity style={styles.addBtn} onPress={addApp}>
              <Text style={{ color: "#fff" }}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  appsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
    paddingVertical: 20,
  },

  appItem: {
    alignItems: "center",
  },

  appCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  addCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#555",
  },

  appName: {
    marginTop: 8,
    fontSize: 14,
    color: "#fff",
  },

  /* MODAL */
  modal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: 250,
    backgroundColor: "#111",
    padding: 20,
    borderRadius: 10,
  },

  input: {
    backgroundColor: "#222",
    color: "#fff",
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },

  addBtn: {
    marginTop: 10,
    backgroundColor: "red",
    padding: 10,
    alignItems: "center",
    borderRadius: 5,
  },
});