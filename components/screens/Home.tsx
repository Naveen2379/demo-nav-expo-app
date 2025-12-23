import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      {/* <Link href="/notifications">
        <Text style={styles.linkText}>Go to notifications</Text>
      </Link> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, marginBottom: 12 },
  linkText: { color: "#007aff", fontSize: 16 },
});