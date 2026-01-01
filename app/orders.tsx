import { Link } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

type Order = {
  id: string;
  date: string;
  total: number;
  status: "Delivered" | "Shipped" | "Processing";
  items: number;
};

const sampleOrders: Order[] = [
  { id: "#ORD001", date: "Dec 20, 2025", total: 149.97, status: "Delivered", items: 3 },
  { id: "#ORD002", date: "Dec 15, 2025", total: 89.99, status: "Delivered", items: 1 },
  { id: "#ORD003", date: "Dec 10, 2025", total: 299.99, status: "Shipped", items: 2 },
];

const statusColor = (status: string) => {
  switch (status) {
    case "Delivered":
      return "#4CAF50";
    case "Shipped":
      return "#FF9800";
    case "Processing":
      return "#2196F3";
    default:
      return "#999";
  }
};

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>
      <FlatList
        data={sampleOrders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>{item.id}</Text>
              <Text style={[styles.status, { color: statusColor(item.status) }]}>{item.status}</Text>
            </View>
            <Text style={styles.orderDate}>{item.date}</Text>
            <View style={styles.orderFooter}>
              <Text style={styles.items}>{item.items} items</Text>
              <Text style={styles.total}>${item.total.toFixed(2)}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
      <View style={styles.linkContainer}>
        <Link href="/products">
          <Text style={styles.linkText}>Continue Shopping</Text>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 20 },
  listContent: { paddingBottom: 20 },
  linkContainer: { alignItems: "center", marginTop: 40 },
  orderCard: { backgroundColor: "#f9f9f9", padding: 16, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: "#e0e0e0" },
  orderHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  orderId: { fontSize: 16, fontWeight: "600" },
  status: { fontSize: 12, fontWeight: "600" },
  orderDate: { fontSize: 12, color: "#999", marginBottom: 12 },
  orderFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  items: { fontSize: 12, color: "#666" },
  total: { fontSize: 16, fontWeight: "600", color: "#333" },
  linkText: { color: "#007aff", fontSize: 16, fontWeight: "500", textAlign: "center" },
});
