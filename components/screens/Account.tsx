import { Link } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function AccountScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>My Account</Text>

      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <View>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john.doe@example.com</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Full Name:</Text>
          <Text style={styles.value}>John Doe</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>john.doe@example.com</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>+1 234 567 8900</Text>
        </View>
        <Text style={styles.editBtn}>Edit Profile</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Addresses</Text>
        <View style={styles.addressCard}>
          <Text style={styles.addressLabel}>Home</Text>
          <Text style={styles.addressText}>123 Main Street, Apt 4B</Text>
          <Text style={styles.addressText}>New York, NY 10001</Text>
        </View>
        <Text style={styles.actionText}>+ Add New Address</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.preferenceRow}>
          <Text style={styles.prefLabel}>Email Notifications</Text>
          <Text style={styles.prefValue}>On</Text>
        </View>
        <View style={styles.preferenceRow}>
          <Text style={styles.prefLabel}>Order Updates</Text>
          <Text style={styles.prefValue}>On</Text>
        </View>
        <View style={styles.preferenceRow}>
          <Text style={styles.prefLabel}>Promotional Offers</Text>
          <Text style={styles.prefValue}>Off</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        <Text style={styles.supportOption}>Help Center</Text>
        <Text style={styles.supportOption}>Contact Us</Text>
        <Text style={styles.supportOption}>Privacy Policy</Text>
        <Text style={styles.supportOption}>Terms & Conditions</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.logoutBtn}>Sign Out</Text>
      </View>

      <View style={styles.linkContainer}>
        <Link href="/home">
          <Text style={styles.backLink}>Back to Home</Text>
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { paddingHorizontal: 20, paddingVertical: 20 },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 24 },
  linkContainer: { alignItems: "center", marginTop: 40 },
  profileSection: { flexDirection: "row", alignItems: "center", marginBottom: 24, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: "#e0e0e0" },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: "#007aff", alignItems: "center", justifyContent: "center", marginRight: 16 },
  avatarText: { color: "#fff", fontSize: 20, fontWeight: "600" },
  name: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  email: { fontSize: 12, color: "#999" },
  section: { marginBottom: 24, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: "#e0e0e0" },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 12, color: "#333" },
  infoRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  label: { fontSize: 14, color: "#666" },
  value: { fontSize: 14, fontWeight: "500", color: "#333" },
  editBtn: { marginTop: 12, color: "#007aff", fontWeight: "600", fontSize: 14 },
  addressCard: { backgroundColor: "#f9f9f9", padding: 12, borderRadius: 8, marginBottom: 12 },
  addressLabel: { fontSize: 12, fontWeight: "600", color: "#666", marginBottom: 4 },
  addressText: { fontSize: 13, color: "#333", marginBottom: 2 },
  actionText: { color: "#007aff", fontWeight: "600", fontSize: 14 },
  preferenceRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
  prefLabel: { fontSize: 14, color: "#333" },
  prefValue: { fontSize: 14, fontWeight: "500", color: "#666" },
  supportOption: { fontSize: 14, color: "#007aff", fontWeight: "500", marginBottom: 10 },
  logoutBtn: { color: "#ff3b30", fontSize: 16, fontWeight: "600", textAlign: "center", paddingVertical: 12 },
  backLink: { color: "#007aff", fontSize: 16, fontWeight: "500", textAlign: "center" },
});
