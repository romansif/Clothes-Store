import type { RouteRecordRaw } from "vue-router";

export const ROUTES = {
  signUp: "auth.sign-up",
  signIn: "auth.sign-in",
  home: "home",
  shop: "shop",
  newCollections: "collections.new",
  seasons: "seasons",
  winter: "seasons.winter",
  spring: "seasons.spring",
  summer: "seasons.summer",
  autumn: "seasons.autumn",
  productDetails: "product.details",
  cart: "cart",
  favorites: "favorites",
  profile: "profile",
  sellerProducts: "seller.products",
  orders: "orders",
  activeOrders: "orders.active",
  sellerOrders: "seller.orders",
  productCreate: "product.create",
  productEdit: "product.edit",
  checkoutInformation: "checkout.information",
  checkoutShipping: "checkout.shipping",
  checkoutPayment: "checkout.payment",
  checkoutSuccess: "checkout.success",
  about: "about",
  prices: "prices",
  contacts: "contacts",
  conversations: "conversations",
  notFound: "not-found",
} as const;

export const routes: RouteRecordRaw[] = [
  {
    path: "/auth",
    meta: { guestOnly: true },
    component: () => import("@/app/layouts/AuthLayout.vue"),
    children: [
      {
        path: "signUp",
        name: ROUTES.signUp,
        component: () => import("@/pages/auth/RegisterPage.vue"),
      },
      {
        path: "signIn",
        name: ROUTES.signIn,
        component: () => import("@/pages/auth/LoginPage.vue"),
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/app/layouts/MainLayout.vue"),
    children: [
      {
        path: "/home",
        name: ROUTES.home,
        component: () => import("@/pages/home/HomePage.vue"),
      },
      {
        path: "shop",
        name: ROUTES.shop,
        component: () => import("@/pages/product/ProductsPage.vue"),
      },
      {
        path: "shop/new-collections",
        name: ROUTES.newCollections,
        component: () => import("@/pages/collection/CollectionPage.vue"),
      },
      {
        path: "shop/seasons-catalog",
        name: ROUTES.seasons,
        component: () => import("@/pages/collection/SeasonsCatalogPage.vue"),
      },
      {
        path: "shop/winter-catalog",
        name: ROUTES.winter,
        component: () => import("@/pages/collection/WinterSeasonPage.vue"),
      },
      {
        path: "shop/spring-catalog",
        name: ROUTES.spring,
        component: () => import("@/pages/collection/SpringSeasonPage.vue"),
      },
      {
        path: "shop/summer-catalog",
        name: ROUTES.summer,
        component: () => import("@/pages/collection/SummerSeasonPage.vue"),
      },
      {
        path: "shop/autumn-catalog",
        name: ROUTES.autumn,
        component: () => import("@/pages/collection/AutumnSeasonPage.vue"),
      },
      {
        path: "shop/product/info/:id",
        name: ROUTES.productDetails,
        component: () => import("@/pages/product/ProductDetailPage.vue"),
      },
      {
        path: "shop/my-cart/:id",
        meta: { requiresAuth: true },
        name: ROUTES.cart,
        component: () => import("@/pages/cart/CartPage.vue"),
      },
      {
        path: "shop/my-favorite/:id",
        meta: { requiresAuth: true },
        name: ROUTES.favorites,
        component: () => import("@/pages/favorite/FavoritePage.vue"),
      },
    ],
  },
  {
    path: "/",
    meta: { requiresAuth: true },
    component: () => import("@/app/layouts/ProfileLayout.vue"),
    children: [
      {
        path: "profile/:id",
        name: ROUTES.profile,
        component: () => import("@/pages/profile/ProfilePage.vue"),
      },
      {
        path: "seller/products/:id",
        name: ROUTES.sellerProducts,
        component: () => import("@/pages/product/SellerProductsPage.vue"),
      },
      {
        path: "orders/:id",
        name: ROUTES.orders,
        component: () => import("@/pages/order/AllOrdersPage.vue"),
      },
      {
        path: "active/orders/:id",
        name: ROUTES.activeOrders,
        component: () => import("@/pages/order/ActiveOrdersPage.vue"),
      },
      {
        path: "seller/orders/:id",
        name: ROUTES.sellerOrders,
        component: () => import("@/pages/order/SellerOrders.vue"),
      },
    ],
  },
  {
    path: "/",
    meta: { requiresAuth: true },
    component: () => import("@/app/layouts/ProductFormLayout.vue"),
    children: [
      {
        path: "create/product",
        name: ROUTES.productCreate,
        component: () => import("@/pages/product-form/CreateProductPage.vue"),
      },
      {
        path: "edit/product/:id",
        name: ROUTES.productEdit,
        component: () => import("@/pages/product-form/EditProductPage.vue"),
      },
    ],
  },
  {
    path: "/checkout",
    meta: { requiresAuth: true },
    component: () => import("@/app/layouts/CheckoutLayout.vue"),
    children: [
      {
        path: "information",
        name: ROUTES.checkoutInformation,
        component: () => import("@/pages/checkout/InformationPage.vue"),
      },
      {
        path: "shipping",
        name: ROUTES.checkoutShipping,
        component: () => import("@/pages/checkout/ShippingPage.vue"),
      },
      {
        path: "payment",
        name: ROUTES.checkoutPayment,
        component: () => import("@/pages/checkout/PaymentPage.vue"),
      },
      {
        path: "/payment-success",
        meta: { requiresAuth: true },
        name: ROUTES.checkoutSuccess,
        component: () => import("@/pages/checkout/PaymentSuccessPage.vue"),
      },
    ],
  },
  {
    path: "/conversations/:id?",
    meta: { requiresAuth: true },
    name: ROUTES.conversations,
    component: () => import("@/pages/conversation/ConversationPage.vue"),
  },
  {
    path: "/info",
    component: () => import("@/app/layouts/InfoLayout.vue"),
    children: [
      {
        path: "about",
        name: ROUTES.about,
        component: () => import("@/pages/info/AboutPage.vue"),
      },
      {
        path: "prices",
        name: ROUTES.prices,
        component: () => import("@/pages/info/PricesPage.vue"),
      },
      {
        path: "contacts",
        name: ROUTES.contacts,
        component: () => import("@/pages/info/ContactsPage.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: ROUTES.notFound,
    component: () => import("@/pages/NotFound.vue"),
  },
];
