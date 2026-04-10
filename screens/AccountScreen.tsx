import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import BottomTabBar from "../components/BottomTabBar";

type Props = {
  onGoHome: () => void;
  onGoExplore: () => void;
  onGoCart: () => void;
  onGoFavourite: () => void;
  onGoAccount: () => void;
};

type MenuRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
};

function MenuRow({ icon, label }: MenuRowProps) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.menuRow}>
      <View style={styles.menuLeft}>
        <Ionicons name={icon} size={22} color="#181725" />
        <Text style={styles.menuText}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#181725" />
    </TouchableOpacity>
  );
}

export default function AccountScreen({
  onGoHome,
  onGoExplore,
  onGoCart,
  onGoFavourite,
  onGoAccount,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.profileRow}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          style={styles.avatar}
        />

        <View style={styles.profileInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>Afsar Hossen</Text>
            <Ionicons name="create-outline" size={16} color="#53B175" />
          </View>
          <Text style={styles.email}>Imshuvo97@gmail.com</Text>
        </View>
      </View>

      <View style={styles.menuWrap}>
        <MenuRow icon="receipt-outline" label="Orders" />
        <MenuRow icon="person-outline" label="My Details" />
        <MenuRow icon="location-outline" label="Delivery Address" />
        <MenuRow icon="card-outline" label="Payment Methods" />
        <MenuRow icon="pricetag-outline" label="Promo Cord" />
        <MenuRow icon="notifications-outline" label="Notifications" />
        <MenuRow icon="help-circle-outline" label="Help" />
        <MenuRow icon="information-circle-outline" label="About" />
      </View>

      <TouchableOpacity activeOpacity={0.85} style={styles.logoutBtn}>
        <Ionicons name="log-out-outline" size={22} color="#53B175" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <View style={styles.bottomWrap}>
        <BottomTabBar
          active="account"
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
    paddingTop: 44,
  },
  profileRow: {
    height: 120,
    paddingHorizontal: 25,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 27,
    marginRight: 18,
  },
  profileInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
    color: "#181725",
    marginRight: 8,
  },
  email: {
    marginTop: 4,
    fontSize: 16,
    color: "#7C7C7C",
  },
  menuWrap: {
    borderTopWidth: 1,
    borderTopColor: "#E2E2E2",
  },
  menuRow: {
    height: 61,
    paddingHorizontal: 25,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuText: {
    fontSize: 18,
    color: "#181725",
    marginLeft: 18,
    fontWeight: "500",
  },
  logoutBtn: {
    height: 67,
    marginHorizontal: 25,
    borderRadius: 19,
    backgroundColor: "#F2F3F2",
    marginTop: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  logoutText: {
    fontSize: 18,
    color: "#53B175",
    fontWeight: "600",
  },
  bottomWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
});