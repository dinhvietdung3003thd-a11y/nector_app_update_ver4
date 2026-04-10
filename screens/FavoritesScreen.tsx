import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BottomTabBar from "../components/BottomTabBar";
import ErrorScreen from "./ErrorScreen";

type Props = {
  onGoHome: () => void;
  onGoExplore: () => void;
  onGoCart: () => void;
  onGoFavourite: () => void;
  onGoAccount: () => void;
  showError: boolean;
  onShowError: () => void;
  onCloseError: () => void;
  onRetryError: () => void;
  onBackHomeFromError: () => void;
};

export default function FavoritesScreen({
  onGoHome,
  onGoExplore,
  onGoCart,
  onGoFavourite,
  onGoAccount,
  showError,
  onShowError,
  onCloseError,
  onRetryError,
  onBackHomeFromError,
}: Props) {
  if (showError) {
    return (
      <ErrorScreen
        onClose={onCloseError}
        onRetry={onRetryError}
        onBackHome={onBackHomeFromError}
        onGoHome={onGoHome}
        onGoExplore={onGoExplore}
        onGoCart={onGoCart}
        onGoFavourite={onGoFavourite}
        onGoAccount={onGoAccount}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favourite</Text>

      <View style={styles.item}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/2553/2553691.png",
          }}
          style={styles.image}
        />

        <View style={styles.info}>
          <Text style={styles.name}>Sprite Can</Text>
          <Text style={styles.sub}>325ml, Price</Text>
        </View>

        <Text style={styles.price}>$1.50</Text>
        <Ionicons name="chevron-forward" size={18} color="#181725" />
      </View>

      <TouchableOpacity
        style={styles.addButton}
        activeOpacity={0.85}
        onPress={onShowError}
      >
        <Text style={styles.addButtonText}>Add All To Cart</Text>
      </TouchableOpacity>

      <View style={styles.bottomBarWrap}>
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
    backgroundColor: "#FFFFFF",
    paddingTop: 58,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: "#181725",
    marginBottom: 18,
  },
  item: {
    height: 77,
    marginHorizontal: 25,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#E2E2E2",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  image: {
    width: 32,
    height: 32,
    resizeMode: "contain",
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#181725",
  },
  sub: {
    fontSize: 14,
    color: "#7C7C7C",
    marginTop: 2,
  },
  price: {
    fontSize: 18,
    fontWeight: "600",
    color: "#181725",
    marginRight: 10,
  },
  addButton: {
    position: "absolute",
    left: 25,
    right: 25,
    bottom: 110,
    height: 67,
    borderRadius: 19,
    backgroundColor: "#53B175",
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  bottomBarWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
});