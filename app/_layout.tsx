import { Link, Slot } from "expo-router";
import { Drawer } from "expo-router/drawer";
import {
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const isWeb = () => {
  try {
    return typeof window !== "undefined";
  } catch {
    return false;
  }
};

function TopNavigation() {
  return (
    <View style={styles.topNav}>
      <View style={styles.navContainer}>
        <Link href="/home" asChild>
          <Text style={styles.navLabel}>Home</Text>
        </Link>
        <Link href="/products" asChild>
          <Text style={styles.navLabel}>Products</Text>
        </Link>
        <Link href="/notifications" asChild>
          <Text style={styles.navLabel}>Notifications</Text>
        </Link>
      </View>
    </View>
  );
}

export default function RootLayout() {
  const { width } = useWindowDimensions();
  console.log("Window width:", width);
  const isMobile = width < 600;

  if (!isMobile && isWeb()) {
    return (
      <View style={styles.webContainer}>
        <TopNavigation />
        <Slot />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerShown: true,
          drawerStyle: styles.drawer,
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            drawerItemStyle: { display: "none" },
          }}
        />
        <Drawer.Screen
          name="home"
          options={{
            drawerLabel: "Home",
            title: "Home",
          }}
        />
        <Drawer.Screen
          name="products"
          options={{
            drawerLabel: "Products",
            title: "Products",
          }}
        />
        <Drawer.Screen
          name="notifications"
          options={{
            drawerLabel: "Notifications",
            title: "Notifications",
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  webContainer: {
    flex: 1,
  },
  topNav: {
    backgroundColor: "#f8f8f8",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    paddingVertical: 12,
  },
  navContainer: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 24,
  },
  navLabel: {
    fontSize: 16,
    color: "#007aff",
    fontWeight: "500",
  },
  drawer: {
    width: 250,
  },
  content: {
    flex: 1,
  },
});
