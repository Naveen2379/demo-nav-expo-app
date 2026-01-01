import { Link } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

type CartItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
};

const sampleCartItems: CartItem[] = [
  { id: 1, title: "Wireless Headphones", price: 79.99, quantity: 1 },
  { id: 2, title: "Phone Case", price: 19.99, quantity: 2 },
  { id: 3, title: "USB-C Cable", price: 12.99, quantity: 1 },
];

export default function CartScreen() {
  const total = sampleCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping Cart</Text>
      <FlatList
        data={sampleCartItems}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemMeta}>Qty: {item.quantity}</Text>
            </View>
            <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalPrice}>${total.toFixed(2)}</Text>
        </View>
        <Text style={styles.checkoutBtn}>Proceed to Checkout</Text>
        <View style={styles.linkContainer}>
          <Link href="/products">
            <Text style={styles.linkText}>Continue Shopping</Text>
          </Link>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 20 },
  listContent: { paddingBottom: 20 },
  linkContainer: { alignItems: "center", marginTop: 30 },
  cartItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#e0e0e0" },
  itemInfo: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: "500", marginBottom: 4 },
  itemMeta: { fontSize: 12, color: "#999" },
  itemPrice: { fontSize: 14, fontWeight: "600", color: "#333" },
  footer: { paddingVertical: 20, borderTopWidth: 1, borderTopColor: "#e0e0e0" },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  totalLabel: { fontSize: 16, fontWeight: "600" },
  totalPrice: { fontSize: 16, fontWeight: "600", color: "#007aff" },
  checkoutBtn: { color: "#fff", backgroundColor: "#007aff", padding: 12, textAlign: "center", borderRadius: 8, marginBottom: 12, fontWeight: "600" },
  linkText: { color: "#007aff", fontSize: 14, fontWeight: "500", textAlign: "center" },
});
