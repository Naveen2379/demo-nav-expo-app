import React, { useEffect, useRef, useState } from "react";
import { Animated, Image, StyleSheet, View } from "react-native";

type Props = {
  uri?: string | null;
  style?: any;
  resizeMode?: any;
  accessibilityLabel?: string;
};

export default function ImageWithPlaceholder({
  uri,
  style,
  resizeMode,
  accessibilityLabel,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const opacity = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (!uri) return;
    // simple pulsing animation while loading
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.8,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );
    if (!loaded) anim.start();

    return () => {
      anim.stop();
    };
  }, [uri, loaded, opacity]);

  const flattened = StyleSheet.flatten(style) || {};
  const w = flattened.width;
  const h = flattened.height;

  return (
    <View
      style={[styles.wrapper, style]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
    >
      {!loaded && (
        <Animated.View
          style={[styles.placeholder, { opacity }]}
          pointerEvents="none"
        />
      )}
      {uri ? (
        <Image
          source={{ uri }}
          style={StyleSheet.flatten([{ width: w, height: h, borderRadius: styles.wrapper.borderRadius }])}
          onLoad={() => setLoaded(true)}
          resizeMode={resizeMode || "cover"}
        />
      ) : (
        <View style={styles.empty} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    overflow: "hidden",
    borderRadius: 8,
    backgroundColor: "#eee",
  },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#e5e5e5",
    zIndex: 1,
  },
  empty: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#e5e5e5",
  },
});
