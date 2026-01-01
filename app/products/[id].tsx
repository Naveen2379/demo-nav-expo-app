import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, Image, Modal, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import useFetch from "../../components/hooks/useFetch";
import useImageViewer from "../../components/hooks/useImageViewer";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category?: string;
};

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const url = id ? `https://fakestoreapi.com/products/${id}` : "";
  const { data, loading, error, refetch } = useFetch<Product>(url);
  const product = data as Product | null;
  const { viewerUri, viewerVisible, openViewer, closeViewer } = useImageViewer();

  if (!id) {
    return (
      <View style={styles.center}>
        <Text>Invalid product</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load product</Text>
        <Text onPress={refetch} style={styles.linkText}>
          Retry
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => openViewer(product.image)}
        accessibilityRole="imagebutton"
        accessibilityLabel="View full screen"
      >
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      </Pressable>
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.linkContainer}>
        <Link href="/products">
          <Text style={styles.linkText}>Back to products</Text>
        </Link>
      </View>

      <Modal
        visible={viewerVisible}
        animationType="fade"
        onRequestClose={closeViewer}
      >
        <View style={styles.viewerContainer}>
          <Pressable
            onPress={closeViewer}
            accessibilityLabel="Close image viewer"
            style={styles.viewerClose}
          >
            <Text style={styles.closeText}>Close</Text>
          </Pressable>
          {viewerUri ? (
            <Image
              source={{ uri: viewerUri }}
              style={styles.viewerImage}
              resizeMode="contain"
            />
          ) : null}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  image: { width: "100%", height: 300, marginBottom: 20 },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 8 },
  price: { fontSize: 18, color: "#007aff", marginBottom: 12 },
  description: { fontSize: 16, lineHeight: 22 },
  linkContainer: { flex: 1, justifyContent: "center", alignItems: "center", marginTop: 40 },
  linkText: { color: "#007aff", fontSize: 16, textAlign: "center" },
  errorText: { color: "#ff3b30" },
  viewerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000000",
  },
  viewerImage: { width: "100%", height: "100%" },
  viewerClose: {
    position: "absolute",
    top: Platform.OS === "web" ? 20 : 40,
    right: 20,
    zIndex: 10,
  },
  closeText: { color: "#ffffff", fontSize: 16 },
});
