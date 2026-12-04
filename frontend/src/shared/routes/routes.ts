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
        component: () => import("@/pages/auth/ui/RegisterPage.vue"),
      },
      {
        path: "signIn",
        name: "signIn",
        component: () => import("@/pages/auth/ui/LoginPage.vue"),
      },
    ],
  },
  {
    path: "/",
    name: "home",
    component: () => import("@/pages/home/ui/HomePage.vue"),
  },
  {
    path: "/",
    component: () => import("@/app/layouts/MainLayout.vue"),
    children: [
      {
        path: "shop",
        name: "shop",
        component: () => import("@/pages/products/ui/ProductsPage.vue"),
      },
      {
        path: "shop/new-collections",
        name: "shop/new-collections",
        component: () => import("@/pages/collections/ui/CollectionPage.vue"),
      },
      {
        path: "shop/seasons-catalog",
        name: "shop/seasons-catalog",
        component: () => import("@/pages/collections/ui/SeasonsCatalogPage.vue"),
      },
      {
        path: "shop/winter-catalog",
        name: "shop/winter-catalog",
        component: () => import("@/pages/collections/ui/WinterSeasonPage.vue"),
      },
      {
        path: "shop/spring-catalog",
        name: "shop/spring-catalog",
        component: () => import("@/pages/collections/ui/SpringSeasonPage.vue"),
      },
      {
        path: "shop/summer-catalog",
        name: "shop/summer-catalog",
        component: () => import("@/pages/collections/ui/SummerSeasonPage.vue"),
      },
      {
        path: "shop/autumn-catalog",
        name: "shop/autumn-catalog",
        component: () => import("@/pages/collections/ui/AutumnSeasonPage.vue"),
      },
      {
        path: "shop/product/info/:id",
        name: "product/info",
        component: () => import("@/pages/products/ui/ProductDetailPage.vue"),
      },
      {
        path: "shop/my-cart/:id",
        meta: { requiresAuth: true },
        name: "cart",
        component: () => import("@/pages/cart/ui/CartPage.vue"),
      },
      {
        path: "shop/my-favorite/:id",
        meta: { requiresAuth: true },
        name: "favorite",
        component: () => import("@/pages/favorite/ui/FavoritePage.vue"),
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
        component: () => import("@/pages/profile/ui/ProfilePage.vue"),
      },
      {
        path: "my/products/:id",
        name: "my/products",
        component: () => import("@/pages/products/ui/MyProductsPage.vue"),
      },
      {
        path: "orders/:id",
        name: "orders",
        component: () => import("@/pages/orders/ui/AllOrdersPage.vue"),
      },
      {
        path: "active/orders/:id",
        name: "active/orders",
        component: () => import("@/pages/orders/ui/ActiveOrdersPage.vue"),
      },
      {
        path: "seller/orders/:id",
        name: "seller/orders",
        component: () => import("@/pages/orders/ui/SellerOrders.vue"),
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
        component: () => import("@/pages/product-form/ui/CreateProductPage.vue"),
      },
      {
        path: "edit/product/:id",
        name: "edit/product",
        component: () => import("@/pages/product-form/ui/EditProductPage.vue"),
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
        component: () => import("@/pages/checkout/ui/InformationPage.vue"),
      },
      {
        path: "shipping",
        name: "shipping",
        component: () => import("@/pages/checkout/ui/ShippingPage.vue"),
      },
      {
        path: "payment",
        name: "payment",
        component: () => import("@/pages/checkout/ui/PaymentPage.vue"),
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
        component: () => import("@/pages/info/ui/AboutPage.vue"),
      },
      {
        path: "prices",
        name: "prices",
        component: () => import("@/pages/info/ui/PricesPage.vue"),
      },
      {
        path: "contacts",
        name: "contacts",
        component: () => import("@/pages/info/ui/ContactsPage.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/pages/ui/NotFound.vue"),
  },
  {
    path: "/payment-success",
    meta: { requiresAuth: true },
    name: "payment-success",
    component: () => import("@/pages/checkout/ui/PaymentSuccessPage.vue"),
  },
];
