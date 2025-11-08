import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginPage() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const data = [
    { username: "Rudra", password: "password123@" },
    { username: "Verma", password: "123456789" },
  ];

  const handlePress = async () => {
    setError(""); // clear previous error

    if (!userId.trim()) {
      setError("Enter Username");
      return;
    }

    if (!password.trim()) {
      setError("Enter Password");
      return;
    }

    const user = data.find(
      (item) =>
        item.username === userId.trim() && item.password === password.trim()
    );

    if (user) {
      try {
        await AsyncStorage.setItem("user", user.username);
        router.replace("/"); // navigate to home
      } catch (err) {
        setError("Error saving login data");
      }
    } else {
      setError("Invalid Credentials");
    }
  };

  return (
    <View style={styles.container}>
      <View style={{ marginBottom: 40 }}>
        <Text style={styles.title}>MOVIE MANIA</Text>
      </View>

      <TextInput
        style={styles.input}
        value={userId}
        onChangeText={setUserId}
        placeholder="Enter your Username"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Enter your Password"
        secureTextEntry
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity style={styles.buttonContainer} onPress={handlePress}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 40,
    textAlign: "center",
    fontWeight: "bold",
    color: "#000",
  },
  input: {
    backgroundColor: "#dcdcdc",
    borderRadius: 10,
    marginVertical: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
  },
  buttonContainer: {
    backgroundColor: "#000",
    borderRadius: 25,
    marginTop: 20,
    paddingVertical: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  errorText: {
    color: "red",
    textAlign: "center",
    marginTop: 10,
  },
});
