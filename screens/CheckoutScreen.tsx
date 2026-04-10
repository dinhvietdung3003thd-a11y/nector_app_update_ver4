import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";

type Props = {
  onClose: () => void;
  onPlaceOrder: () => void;
};

type RowProps = {
  label: string;
  value: string;
  isImage?: boolean;
};

function CheckoutRow({ label, value, isImage }: RowProps) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>

      <View style={styles.rowRight}>
        {isImage ? (
          <View style={styles.paymentBadge}>
            <View style={styles.paymentBlue} />
            <View style={styles.paymentRed} />
          </View>
        ) : (
          <Text style={styles.rowValue}>{value}</Text>
        )}
        <Ionicons name="chevron-forward" size={20} color="#181725" />
      </View>
    </TouchableOpacity>
  );
}

export default function CheckoutScreen({ onClose, onPlaceOrder }: Props) {
  return (
    <View style={styles.overlay}>
      <View style={styles.sheet}>
        <View style={styles.header}>
          <Text style={styles.title}>Checkout</Text>
          <TouchableOpacity onPress={onClose} activeOpacity={0.8}>
            <Ionicons name="close" size={28} color="#181725" />
          </TouchableOpacity>
        </View>

        <CheckoutRow label="Delivery" value="Select Method" />
        <CheckoutRow label="Payment" value="" isImage />
        <CheckoutRow label="Promo Code" value="Pick discount" />
        <CheckoutRow label="Total Cost" value="$13.97" />

        <Text style={styles.terms}>
          By placing an order you agree to our{" "}
          <Text style={styles.termsBold}>Terms{"\n"}And Conditions</Text>
        </Text>

        <PrimaryButton title="Place Order" onPress={onPlaceOrder} style={styles.button} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    backgroundColor: "rgba(0,0,0,0.40)",
    justifyContent: "flex-end",
    zIndex: 20,
  },
  sheet: {
    backgroundColor: "#F2F3F2",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 28,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#181725",
  },
  row: {
    minHeight: 61,
    borderTopWidth: 1,
    borderTopColor: "#E2E2E2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLabel: {
    fontSize: 18,
    color: "#7C7C7C",
    fontWeight: "500",
  },
  rowRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowValue: {
    fontSize: 16,
    color: "#181725",
    marginRight: 8,
    fontWeight: "500",
  },
  paymentBadge: {
    width: 24,
    height: 16,
    borderRadius: 3,
    overflow: "hidden",
    flexDirection: "row",
    marginRight: 8,
    borderWidth: 0.5,
    borderColor: "#DDD",
  },
  paymentBlue: {
    flex: 1,
    backgroundColor: "#3464E0",
  },
  paymentRed: {
    flex: 1,
    backgroundColor: "#F3605B",
  },
  terms: {
    marginTop: 18,
    marginBottom: 26,
    fontSize: 14,
    lineHeight: 21,
    color: "#7C7C7C",
  },
  termsBold: {
    color: "#181725",
    fontWeight: "600",
  },
  button: {
    marginTop: 4,
  },
});