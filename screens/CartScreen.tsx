import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import BottomTabBar from "../components/BottomTabBar";
import mockData from "../data/mockData";
import CheckoutScreen from "./CheckoutScreen";

type Props = {
  onGoHome: () => void;
  onGoExplore: () => void;
  onGoCart: () => void;
  onGoFavourite: () => void;
  onGoAccount: () => void;
  onOpenCheckout: () => void;
  showCheckout: boolean;
  onCloseCheckout: () => void;
};

export default function CartScreen({
  onGoHome,
  onGoExplore,
  onGoCart,
  onGoFavourite,
  onGoAccount,
  onOpenCheckout,
  showCheckout,
  onCloseCheckout,
}: Props) {
  const data = mockData.homeProducts.slice(0, 2);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.info}>
              <Text style={styles.name}>
                {index === 0 ? "Bell Pepper Red" : "Egg Chicken Red"}
              </Text>
              <Text style={styles.sub}>
                {index === 0 ? "1kg, Price" : "4pcs, Price"}
              </Text>

              <View style={styles.qtyWrap}>
                <TouchableOpacity style={styles.qtyBtn}>
                  <Text style={styles.minus}>-</Text>
                </TouchableOpacity>

                <Text style={styles.qtyValue}>1</Text>

                <TouchableOpacity style={styles.qtyBtn}>
                  <Text style={styles.plus}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.closeItem}>
              <Ionicons name="close" size={20} color="#B3B3B3" />
            </TouchableOpacity>

            <Text style={styles.price}>{index === 0 ? "$4.99" : "$4.99"}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.checkoutButton} onPress={onOpenCheckout} activeOpacity={0.85}>
        <Text style={styles.checkoutText}>Go to Checkout</Text>
      </TouchableOpacity>

      <BottomTabBar
        active="cart"
        onGoHome={onGoHome}
        onGoExplore={onGoExplore}
        onGoCart={onGoCart}
        onGoFavourite={onGoFavourite}
        onGoAccount={onGoAccount}
      />

      {showCheckout && (
        <CheckoutScreen onClose={onCloseCheckout} onPlaceOrder={onOpenCheckout} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFDFD",
    paddingTop: 58,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: "#181725",
    marginBottom: 18,
  },
  listContent: {
    paddingHorizontal: 25,
    paddingBottom: 140,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 22,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    position: "relative",
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 12,
    marginRight: 18,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#181725",
    marginBottom: 4,
  },
  sub: {
    fontSize: 14,
    color: "#7C7C7C",
    marginBottom: 18,
  },
  qtyWrap: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
    width: 45,
    height: 45,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    justifyContent: "center",
    alignItems: "center",
  },
  minus: {
    fontSize: 22,
    color: "#B3B3B3",
    fontWeight: "600",
  },
  plus: {
    fontSize: 22,
    color: "#53B175",
    fontWeight: "600",
  },
  qtyValue: {
    marginHorizontal: 18,
    fontSize: 18,
    fontWeight: "600",
    color: "#181725",
  },
  closeItem: {
    position: "absolute",
    top: 18,
    right: 0,
  },
  price: {
    position: "absolute",
    right: 0,
    bottom: 34,
    fontSize: 18,
    fontWeight: "600",
    color: "#181725",
  },
  checkoutButton: {
    position: "absolute",
    left: 25,
    right: 25,
    bottom: 95,
    height: 67,
    borderRadius: 19,
    backgroundColor: "#53B175",
    alignItems: "center",
    justifyContent: "center",
  },
  checkoutText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "600",
  },
});