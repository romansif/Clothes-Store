export const queryKeys = {
    user: ["user"] as const,
    cart: ["cart"] as const,
    favorite: ["favorite"] as const,

    products: ["products"] as const,
    myProducts: ["myProducts"] as const,
    filteredProducts: ["filteredProducts"] as const,
    yearProducts: ["yearProducts"] as const,
    weekProducts: ["weekProducts"] as const,
    seasonCatalog: ["seasonCatalog"] as const,

    orders: ["orders"] as const,
    activeOrders: ["activeOrders"] as const,
    orderItems: ["orderItems"] as const,

    userAddresses: ["userAddresses"] as const,
    userAddress: ["userAddress"] as const,
    userPaymentCards: ["userPaymentCards"] as const,
    userPaymentCard: ["userPaymentCard"] as const,

    sellerItems: ["sellerItems"] as const,
    reviews: ["reviews"] as const,
    filteredReviews: ["filteredReviews"] as const,
    myReviews: ["reviews", "mine"] as const,

    conversations: ["conversations"] as const,
    messages: (conversationId: string | null) => ["messages", conversationId] as const,
};