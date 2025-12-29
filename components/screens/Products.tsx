import { Link } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import useFetch from "../hooks/useFetch";
import ImageWithPlaceholder from "../ImageWithPlaceholder";

type Product = {
  id: number;
  title: string;
  url?: string;
  thumbnailUrl?: string;
  image?: string;
};

export default function ProductsScreen() {
  const { data, loading, error, refetch } = useFetch<Product[]>(
    "https://fakestoreapi.com/products"
  );
  const products = useMemo(() => data ?? [], [data]);
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [viewerUri, setViewerUri] = useState<string | null>(null);
  const [viewerVisible, setViewerVisible] = useState(false);

  const numColumns = width < 600 ? 2 : width < 900 ? 3 : 4;
  const horizontalPadding = 32; // left + right padding
  const gap = 12 * (numColumns - 1);
  const imageSize = Math.max(
    80,
    Math.floor((width - horizontalPadding - gap) / numColumns)
  );

  const visibleProducts = useMemo(() => {
    // simple client-side pagination for demo APIs that don't support paging
    return products.slice(0, page * pageSize);
  }, [products, page]);

  const loadMore = useCallback(() => {
    if (visibleProducts.length < products.length) {
      setPage((p) => p + 1);
    }
  }, [products.length, visibleProducts.length]);

  const openViewer = useCallback((uri?: string) => {
    if (uri) {
      setViewerUri(uri);
      setViewerVisible(true);
    }
  }, []);

  const closeViewer = useCallback(() => {
    setViewerVisible(false);
    setViewerUri(null);
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Error: {error.message}</Text>
        <Text onPress={refetch} style={styles.linkText}>
          Try again
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* <Text style={styles.title}>Products</Text> */}

      <FlatList
        data={visibleProducts}
        keyExtractor={(item) => String(item.id)}
        numColumns={numColumns}
        renderItem={({ item }) => {
          const img = (item as any).image || (item as any).thumbnailUrl;
          return (
            <Pressable
              onPress={() => openViewer(img)}
              accessibilityRole="imagebutton"
              accessibilityLabel={item.title}
              android_ripple={{ color: "transparent" }}
              style={[styles.card, { width: imageSize }]}
            >
              <ImageWithPlaceholder
                uri={img}
                style={{ width: imageSize, height: imageSize }}
                accessibilityLabel={item.title}
              />
              <Text style={styles.productItem} numberOfLines={2}>
                {item.title}
              </Text>

              <Link href={`/products/${item.id}` as any} asChild>
                <Text style={styles.detailsLink}>Details</Text>
              </Link>
            </Pressable>
          );
        }}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={
          numColumns > 1 ? { justifyContent: "space-between" } : undefined
        }
        showsVerticalScrollIndicator={false}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        removeClippedSubviews={Platform.OS === "android"}
      />

      <Link href="/home">
        <Text style={styles.linkText}>Go to Home</Text>
      </Link>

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
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 20,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, marginBottom: 12 },
  linkText: { color: "#007aff", fontSize: 16 },
  listContent: { paddingHorizontal: 16, paddingBottom: 32 },
  card: {
    marginVertical: 12,
    padding: 12,
    justifyContent: "flex-start",
    alignItems: "center",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 12,
  },
  image: {
    borderRadius: 8,
  },
  productItem: { fontSize: 14, marginTop: 8, textAlign: "center" },
  detailsLink: { color: "#007aff", marginTop: 6 },
  errorText: { color: "#ff3b30" },
  viewerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  viewerImage: { width: "100%", height: "100%" },
  viewerClose: {
    position: "absolute",
    top: Platform.OS === "web" ? 20 : 40,
    right: 20,
    zIndex: 10,
  },
  closeText: { color: "#000000", fontSize: 16 },
});
