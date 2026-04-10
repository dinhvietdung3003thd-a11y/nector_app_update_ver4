import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import BottomTabBar from "../components/BottomTabBar";
import PrimaryButton from "../components/PrimaryButton";

type Props = {
  onClose: () => void;
  onRetry: () => void;
  onBackHome: () => void;
  onGoHome: () => void;
  onGoExplore: () => void;
  onGoCart: () => void;
  onGoFavourite: () => void;
  onGoAccount: () => void;
};

export default function ErrorScreen({
  onClose,
  onRetry,
  onBackHome,
  onGoHome,
  onGoExplore,
  onGoCart,
  onGoFavourite,
  onGoAccount,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Favourite</Text>

      <View style={styles.fakeItemRow}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/2553/2553691.png" }}
          style={styles.fakeThumb}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.fakeName}>Sprite Can</Text>
          <Text style={styles.fakeSub}>325ml, Price</Text>
        </View>
        <Text style={styles.fakePrice}>$1.50</Text>
        <Ionicons name="chevron-forward" size={18} color="#181725" />
      </View>

      <View style={styles.overlay} />

      <View style={styles.modal}>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.8}>
          <Ionicons name="close" size={28} color="#181725" />
        </TouchableOpacity>

        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/869/869636.png",
          }}
          style={styles.errorImage}
        />

        <Text style={styles.title}>Oops! Order Failed</Text>
        <Text style={styles.subtitle}>Something went tembly wrong.</Text>

        <PrimaryButton title="Please Try Again" onPress={onRetry} style={styles.retryButton} />

        <TouchableOpacity onPress={onBackHome} activeOpacity={0.8}>
          <Text style={styles.backText}>Back to home</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabWrap}>
        <BottomTabBar
          active="favourite"
          onGoHome={onGoHome}
          onGoExplore={onGoExplore}
          onGoCart={onGoCart}
          onGoFavourite={onGoFavourite}
          onGoAccount={onGoAccount}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 58,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: "#181725",
    marginBottom: 18,
  },
  fakeItemRow: {
    height: 77,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#E2E2E2",
    marginHorizontal: 25,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  fakeThumb: {
    width: 32,
    height: 32,
    resizeMode: "contain",
    marginRight: 14,
  },
  fakeName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#181725",
  },
  fakeSub: {
    fontSize: 14,
    color: "#7C7C7C",
    marginTop: 2,
  },
  fakePrice: {
    fontSize: 18,
    fontWeight: "600",
    color: "#181725",
    marginRight: 10,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.40)",
  },
  modal: {
    position: "absolute",
    left: 25,
    right: 25,
    top: 184,
    backgroundColor: "#fff",
    borderRadius: 18,
    alignItems: "center",
    paddingTop: 22,
    paddingHorizontal: 25,
    paddingBottom: 24,
    zIndex: 10,
  },
  closeBtn: {
    position: "absolute",
    top: 18,
    left: 18,
    zIndex: 11,
  },
  errorImage: {
    width: 222,
    height: 222,
    resizeMode: "contain",
    marginTop: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#181725",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#7C7C7C",
    textAlign: "center",
  },
  retryButton: {
    width: "100%",
    marginTop: 47,
  },
  backText: {
    marginTop: 18,
    fontSize: 18,
    fontWeight: "500",
    color: "#181725",
  },
  tabWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
});