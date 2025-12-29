import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import useFetch from "../../components/hooks/useFetch";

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
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <Link href="/products">
        <Text style={styles.linkText}>Back to products</Text>
      </Link>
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
  linkText: { color: "#007aff", marginTop: 20 },
  errorText: { color: "#ff3b30" },
});
