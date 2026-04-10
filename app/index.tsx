import React, { useState } from "react";
import AccountScreen from "../screens/AccountScreen";
import BeveragesScreen from "../screens/BeveragesScreen";
import CartScreen from "../screens/CartScreen";
import ExploreScreen from "../screens/ExploreScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import FilterScreen from "../screens/FilterScreen";
import HomeScreen from "../screens/HomeScreen";
import OrderAcceptedScreen from "../screens/OrderAcceptedScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import SearchScreen from "../screens/SearchScreen";

type ScreenName =
  | "home"
  | "explore"
  | "beverages"
  | "productDetail"
  | "search"
  | "filters"
  | "cart"
  | "favourite"
  | "orderAccepted"
  | "account";

export default function Index() {
  const [screen, setScreen] = useState<ScreenName>("home");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showError, setShowError] = useState(false);

  switch (screen) {
    case "home":
      return (
        <HomeScreen
          onExplore={() => setScreen("explore")}
          onOpenProduct={(item: any) => {
            setSelectedProduct(item);
            setScreen("productDetail");
          }}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
          onGoAccount={() => setScreen("account")}
        />
      );

    case "explore":
      return (
        <ExploreScreen
          onBack={() => setScreen("home")}
          onOpenSearch={() => setScreen("search")}
          onOpenCategory={(category: any) => {
            const title = category?.title?.toLowerCase?.() || "";
            if (title.includes("beverage")) {
              setScreen("beverages");
            }
          }}
          onGoHome={() => setScreen("home")}
          onGoExplore={() => setScreen("explore")}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
          onGoAccount={() => setScreen("account")}
        />
      );

    case "beverages":
      return (
        <BeveragesScreen
          onBack={() => setScreen("explore")}
          onOpenProduct={(item: any) => {
            setSelectedProduct(item);
            setScreen("productDetail");
          }}
          onGoHome={() => setScreen("home")}
          onGoExplore={() => setScreen("explore")}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
          onGoAccount={() => setScreen("account")}
        />
      );

    case "productDetail":
      return (
        <ProductDetailScreen
          product={selectedProduct}
          onBack={() => {
            if (
              selectedProduct?.category &&
              selectedProduct.category.toLowerCase().includes("beverage")
            ) {
              setScreen("beverages");
            } else {
              setScreen("home");
            }
          }}
          onGoHome={() => setScreen("home")}
          onGoExplore={() => setScreen("explore")}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
        />
      );

    case "search":
      return (
        <SearchScreen
          onBack={() => setScreen("explore")}
          onOpenFilters={() => setScreen("filters")}
          onGoHome={() => setScreen("home")}
          onGoExplore={() => setScreen("explore")}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
          onGoAccount={() => setScreen("account")}
        />
      );

    case "filters":
      return (
        <FilterScreen
          onBack={() => setScreen("search")}
          onApply={() => setScreen("search")}
        />
      );

    case "cart":
      return (
        <CartScreen
          onGoHome={() => setScreen("home")}
          onGoExplore={() => setScreen("explore")}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
          onGoAccount={() => setScreen("account")}
          showCheckout={showCheckout}
          onCloseCheckout={() => setShowCheckout(false)}
          onOpenCheckout={() => {
            if (showCheckout) {
              setShowCheckout(false);
              setScreen("orderAccepted");
            } else {
              setShowCheckout(true);
            }
          }}
        />
      );

    case "orderAccepted":
      return (
        <OrderAcceptedScreen
          onTrackOrder={() => setScreen("favourite")}
          onBackHome={() => setScreen("home")}
        />
      );

    case "favourite":
      return (
        <FavoritesScreen
          onGoHome={() => setScreen("home")}
          onGoExplore={() => setScreen("explore")}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
          onGoAccount={() => setScreen("account")}
          showError={showError}
          onShowError={() => setShowError(true)}
          onCloseError={() => setShowError(false)}
          onRetryError={() => setShowError(false)}
          onBackHomeFromError={() => {
            setShowError(false);
            setScreen("home");
          }}
        />
      );

    case "account":
      return (
        <AccountScreen
          onGoHome={() => setScreen("home")}
          onGoExplore={() => setScreen("explore")}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
          onGoAccount={() => setScreen("account")}
        />
      );

    default:
      return (
        <HomeScreen
          onExplore={() => setScreen("explore")}
          onOpenProduct={(item: any) => {
            setSelectedProduct(item);
            setScreen("productDetail");
          }}
          onGoCart={() => setScreen("cart")}
          onGoFavourite={() => setScreen("favourite")}
          onGoAccount={() => setScreen("account")}
        />
      );
  }
}