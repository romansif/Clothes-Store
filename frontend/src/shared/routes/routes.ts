import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
  {
    path: "/auth",
    meta: { guestOnly: true },
    component: () => import("@/app/layouts/AuthLayout.vue"),
    children: [
      {
        path: "signUp",
        name: "signUp",
        component: () => import("@/pages/auth/RegisterPage.vue"),
      },
      {
        path: "signIn",
        name: "signIn",
        component: () => import("@/pages/auth/LoginPage.vue"),
      },
    ],
  },
  {
    path: "/",
    name: "home",
    component: () => import("@/pages/home/HomePage.vue"),
  },
  {
    path: "/",
    component: () => import("@/app/layouts/MainLayout.vue"),
    children: [
      {
        path: "shop",
        name: "shop",
        component: () => import("@/pages/product/ProductsPage.vue"),
      },
      {
        path: "shop/new-collections",
        name: "shop/new-collections",
        component: () => import("@/pages/collection/CollectionPage.vue"),
      },
      {
        path: "shop/seasons-catalog",
        name: "shop/seasons-catalog",
        component: () => import("@/pages/collection/SeasonsCatalogPage.vue"),
      },
      {
        path: "shop/winter-catalog",
        name: "shop/winter-catalog",
        component: () => import("@/pages/collection/WinterSeasonPage.vue"),
      },
      {
        path: "shop/spring-catalog",
        name: "shop/spring-catalog",
        component: () => import("@/pages/collection/SpringSeasonPage.vue"),
      },
      {
        path: "shop/summer-catalog",
        name: "shop/summer-catalog",
        component: () => import("@/pages/collection/SummerSeasonPage.vue"),
      },
      {
        path: "shop/autumn-catalog",
        name: "shop/autumn-catalog",
        component: () => import("@/pages/collection/AutumnSeasonPage.vue"),
      },
      {
        path: "shop/product/info/:id",
        name: "product/info",
        component: () => import("@/pages/product/ProductDetailPage.vue"),
      },
      {
        path: "shop/my-cart/:id",
        meta: { requiresAuth: true },
        name: "cart",
        component: () => import("@/pages/cart/CartPage.vue"),
      },
      {
        path: "shop/my-favorite/:id",
        meta: { requiresAuth: true },
        name: "favorite",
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
        name: "profile",
        component: () => import("@/pages/profile/ProfilePage.vue"),
      },
      {
        path: "seller/products/:id",
        name: "seller/products",
        component: () => import("@/pages/product/SellerProductsPage.vue"),
      },
      {
        path: "orders/:id",
        name: "orders",
        component: () => import("@/pages/order/AllOrdersPage.vue"),
      },
      {
        path: "active/orders/:id",
        name: "active/orders",
        component: () => import("@/pages/order/ActiveOrdersPage.vue"),
      },
      {
        path: "seller/orders/:id",
        name: "seller/orders",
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
        name: "create/product",
        component: () => import("@/pages/product-form/CreateProductPage.vue"),
      },
      {
        path: "edit/product/:id",
        name: "edit/product",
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
        name: "information",
        component: () => import("@/pages/checkout/InformationPage.vue"),
      },
      {
        path: "shipping",
        name: "shipping",
        component: () => import("@/pages/checkout/ShippingPage.vue"),
      },
      {
        path: "payment",
        name: "payment",
        component: () => import("@/pages/checkout/PaymentPage.vue"),
      },
    ],
  },
  {
    path: "/info",
    component: () => import("@/app/layouts/InfoLayout.vue"),
    children: [
      {
        path: "about",
        name: "about",
        component: () => import("@/pages/info/AboutPage.vue"),
      },
      {
        path: "prices",
        name: "prices",
        component: () => import("@/pages/info/PricesPage.vue"),
      },
      {
        path: "contacts",
        name: "contacts",
        component: () => import("@/pages/info/ContactsPage.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/pages/NotFound.vue"),
  },
  {
    path: "/payment-success",
    meta: { requiresAuth: true },
    name: "payment-success",
    component: () => import("@/pages/checkout/PaymentSuccessPage.vue"),
  },
  {
    path: "/conversations/:id?",
    meta: { requiresAuth: true },
    name: "conversations",
    component: () => import("@/pages/conversation/ConversationPage.vue"),
  },
];
