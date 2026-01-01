import { Link } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Welcome to Our Store</Text>
        <Text style={styles.heroSubtitle}>Discover amazing products at great prices</Text>
        <Link href="/products">
          <View style={styles.shopButton}>
            <Text style={styles.shopButtonText}>Shop Now</Text>
          </View>
        </Link>
      </View>

      {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Categories</Text>
        <View style={styles.categoriesGrid}>
          <View style={styles.categoryCard}>
            <Text style={styles.categoryEmoji}>👕</Text>
            <Text style={styles.categoryName}>Clothing</Text>
          </View>
          <View style={styles.categoryCard}>
            <Text style={styles.categoryEmoji}>💎</Text>
            <Text style={styles.categoryName}>Jewelry</Text>
          </View>
          <View style={styles.categoryCard}>
            <Text style={styles.categoryEmoji}>📱</Text>
            <Text style={styles.categoryName}>Electronics</Text>
          </View>
          <View style={styles.categoryCard}>
            <Text style={styles.categoryEmoji}>🏠</Text>
            <Text style={styles.categoryName}>Home & Garden</Text>
          </View>
        </View>
      </View> */}

      {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Shop With Us?</Text>
        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🚚</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Free Shipping</Text>
              <Text style={styles.featureDesc}>On orders over $50</Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🔒</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Secure Payment</Text>
              <Text style={styles.featureDesc}>100% secure transactions</Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>↩️</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Easy Returns</Text>
              <Text style={styles.featureDesc}>30-day return policy</Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>💬</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>24/7 Support</Text>
              <Text style={styles.featureDesc}>We&apos;re here to help</Text>
            </View>
          </View>
        </View>
      </View> */}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Links</Text>
        <View style={styles.quickLinks}>
          <Link href="/products">
            <Text style={styles.quickLink}>Browse Products</Text>
          </Link>
          <Link href="/orders">
            <Text style={styles.quickLink}>Track Your Order</Text>
          </Link>
          <Link href="/account">
            <Text style={styles.quickLink}>My Account</Text>
          </Link>
          <Link href="/cart">
            <Text style={styles.quickLink}>View Cart</Text>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  contentContainer: { paddingBottom: 40 },
  hero: { backgroundColor: "#007aff", padding: 32, alignItems: "center" },
  heroTitle: { fontSize: 28, fontWeight: "700", color: "#fff", marginBottom: 8, textAlign: "center" },
  heroSubtitle: { fontSize: 14, color: "#e6f2ff", marginBottom: 20, textAlign: "center" },
  shopButton: { backgroundColor: "#fff", paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  shopButtonText: { color: "#007aff", fontSize: 16, fontWeight: "600" },
  section: { padding: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 16, color: "#333" },
  categoriesGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  categoryCard: { width: "47%", backgroundColor: "#f9f9f9", padding: 20, borderRadius: 12, alignItems: "center", borderWidth: 1, borderColor: "#e0e0e0", marginBottom: 12 },
  categoryEmoji: { fontSize: 32, marginBottom: 8 },
  categoryName: { fontSize: 14, fontWeight: "500", color: "#333" },
  featuresList: {},
  featureItem: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  featureIcon: { fontSize: 28, marginRight: 16, width: 40 },
  featureContent: { flex: 1 },
  featureTitle: { fontSize: 15, fontWeight: "600", marginBottom: 4, color: "#333" },
  featureDesc: { fontSize: 13, color: "#666" },
  quickLinks: {},
  quickLink: { color: "#007aff", fontSize: 15, fontWeight: "500", paddingVertical: 8, marginBottom: 12 },
});