import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BottomTabBar from "../components/BottomTabBar";
import mockData from "../data/mockData";

type Props = {
  onBack: () => void;
  onOpenSearch: () => void;
  onOpenCategory: (category: any) => void;
  onGoHome: () => void;
  onGoExplore: () => void;
  onGoCart: () => void;
  onGoFavourite: () => void;
  onGoAccount: () => void;
};

export default function ExploreScreen({
  onOpenSearch,
  onOpenCategory,
  onGoHome,
  onGoExplore,
  onGoCart,
  onGoFavourite,
  onGoAccount,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find Products</Text>

      <TouchableOpacity
        style={styles.searchBox}
        activeOpacity={0.85}
        onPress={onOpenSearch}
      >
        <Text style={styles.searchText}>Search Store</Text>
      </TouchableOpacity>

      <FlatList
        data={mockData.exploreCategories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.card}
            onPress={() => onOpenCategory(item)}
          >
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <Text style={styles.cardTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.bottomBarWrap}>
        <BottomTabBar
          active="explore"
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
    backgroundColor: "#FCFCFC",
    paddingTop: 58,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: "#181725",
    marginBottom: 20,
  },
  searchBox: {
    height: 52,
    backgroundColor: "#F2F3F2",
    borderRadius: 15,
    justifyContent: "center",
    paddingHorizontal: 20,
    marginHorizontal: 25,
    marginBottom: 20,
  },
  searchText: {
    fontSize: 14,
    color: "#7C7C7C",
  },
  grid: {
    paddingHorizontal: 25,
    paddingBottom: 120,
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    minHeight: 190,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    backgroundColor: "#F8F8F8",
  },
  cardImage: {
    width: 110,
    height: 90,
    resizeMode: "contain",
    marginBottom: 18,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#181725",
    textAlign: "center",
    lineHeight: 22,
  },
  bottomBarWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
});