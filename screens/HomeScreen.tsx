import React from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BottomTabBar from "../components/BottomTabBar";
import ProductCard from "../components/ProductCard";
import SectionHeader from "../components/SectionHeader";
import mockData from "../data/mockData";

type Props = {
  onExplore: () => void;
  onOpenProduct: (item: any) => void;
  onGoCart: () => void;
  onGoFavourite: () => void;
  onGoAccount: () => void;
};

export default function HomeScreen({
  onExplore,
  onOpenProduct,
  onGoCart,
  onGoFavourite,
  onGoAccount,
}: Props) {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/869/869636.png",
            }}
            style={styles.logo}
          />
          <Text style={styles.location}>Dhaka, Banassre</Text>
        </View>

        <TouchableOpacity style={styles.searchBox} activeOpacity={0.85}>
          <Text style={styles.searchText}>Search Store</Text>
        </TouchableOpacity>

        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Fresh Vegetables</Text>
          <Text style={styles.bannerSub}>Get Up To 40% OFF</Text>
        </View>

        <SectionHeader title="Exclusive Offer" onSeeAll={onExplore} />
        <FlatList
          horizontal
          data={mockData.homeProducts}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <ProductCard item={item} onPress={() => onOpenProduct(item)} />
          )}
        />

        <SectionHeader title="Best Selling" onSeeAll={onExplore} />
        <FlatList
          horizontal
          data={mockData.homeProducts}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <ProductCard item={item} onPress={() => onOpenProduct(item)} />
          )}
        />

        <SectionHeader title="Groceries" onSeeAll={onExplore} />
        <FlatList
          horizontal
          data={mockData.exploreCategories}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.categoryCard} activeOpacity={0.85}>
              <Image source={{ uri: item.image }} style={styles.categoryImage} />
              <Text style={styles.categoryTitle}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </ScrollView>

      <View style={styles.bottomBarWrap}>
        <BottomTabBar
          active="shop"
          onGoHome={() => {}}
          onGoExplore={onExplore}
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
  },
  scrollContent: {
    paddingTop: 56,
    paddingBottom: 120,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 28,
    height: 32,
    resizeMode: "contain",
    marginBottom: 8,
  },
  location: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4C4F4D",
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
  banner: {
    marginHorizontal: 25,
    height: 115,
    borderRadius: 18,
    backgroundColor: "#EAF7EE",
    justifyContent: "center",
    paddingHorizontal: 24,
    marginBottom: 30,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#181725",
    marginBottom: 6,
  },
  bannerSub: {
    fontSize: 16,
    color: "#53B175",
    fontWeight: "600",
  },
  horizontalList: {
    paddingLeft: 25,
    paddingRight: 10,
    marginBottom: 26,
  },
  categoryList: {
    paddingLeft: 25,
    paddingRight: 10,
  },
  categoryCard: {
    width: 248,
    height: 105,
    borderRadius: 18,
    backgroundColor: "#F8F8F8",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginRight: 15,
  },
  categoryImage: {
    width: 72,
    height: 72,
    resizeMode: "contain",
    marginRight: 16,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#181725",
    flexShrink: 1,
  },
  bottomBarWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
});