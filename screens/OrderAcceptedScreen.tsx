import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";

type Props = {
  onTrackOrder: () => void;
  onBackHome: () => void;
};

export default function OrderAcceptedScreen({
  onTrackOrder,
  onBackHome,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.illustrationWrap}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/845/845646.png",
          }}
          style={styles.successImage}
        />
      </View>

      <Text style={styles.title}>Your Order has been{"\n"}accepted</Text>

      <Text style={styles.subtitle}>
        Your items has been placced and is on{"\n"}it&apos;s way to being processed
      </Text>

      <PrimaryButton
        title="Track Order"
        onPress={onTrackOrder}
        style={styles.trackButton}
      />

      <TouchableOpacity onPress={onBackHome} activeOpacity={0.8}>
        <Text style={styles.backText}>Back to home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9F6",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 120,
  },
  illustrationWrap: {
    width: 270,
    height: 240,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 42,
  },
  successImage: {
    width: 158,
    height: 158,
    resizeMode: "contain",
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    color: "#181725",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 21,
    color: "#7C7C7C",
    textAlign: "center",
  },
  trackButton: {
    width: "100%",
    marginTop: 145,
  },
  backText: {
    marginTop: 30,
    fontSize: 18,
    fontWeight: "500",
    color: "#181725",
  },
});