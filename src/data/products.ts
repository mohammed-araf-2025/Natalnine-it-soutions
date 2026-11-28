export interface ProductFeature {
  title: string;
  description: string;
  icon: string;
}

export interface ProductItem {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  externalLink?: string;
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  keyHighlights: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: "caartzee",
    name: "Caartzee",
    badge: "Featured SaaS Flagship",
    tagline: "The Future of WhatsApp Conversational Commerce",
    description: "Caartzee is a state-of-the-art WhatsApp-based conversational commerce platform that empowers businesses to showcase catalogs, automate customer checkout, accept payments, and drive high-conversion sales directly within WhatsApp chats.",
    externalLink: "https://caartzee.com",
    keyHighlights: [
      "Zero friction checkout right inside chat",
      "Native Shopify and WooCommerce catalog sync",
      "Automated WhatsApp cart abandonment recovery",
      "Instant WhatsApp Pay, Stripe, and Razorpay integration"
    ],
    features: [
      {
        title: "WhatsApp Commerce",
        description: "Transform WhatsApp from a simple chat app into an end-to-end shopping storefront with frictionless native shopping experiences.",
        icon: "MessageSquareCheck"
      },
      {
        title: "AI-Powered Customer Support",
        description: "Intelligent AI assistant understands conversational intent, answers customer queries, suggests products, and resolves tickets 24/7.",
        icon: "Bot"
      },
      {
        title: "Product Catalogue Management",
        description: "Sync your digital product inventory in real-time, complete with variants, rich images, SKU tracking, and localized pricing.",
        icon: "FolderTree"
      },
      {
        title: "Order Management",
        description: "Unified dashboard to track incoming orders, dispatch updates, generate tracking links, and manage fulfillment effortlessly.",
        icon: "PackageCheck"
      },
      {
        title: "Shopping Cart",
        description: "Interactive in-chat cart where shoppers can update quantities, apply coupon codes, and review tax items before checkout.",
        icon: "ShoppingCart"
      },
      {
        title: "Payment Integration",
        description: "Seamless gateway integrations supporting UPI, credit cards, Apple Pay, Google Pay, and one-click WhatsApp Native Payments.",
        icon: "CreditCard"
      },
      {
        title: "Shopify Integration",
        description: "Direct bi-directional synchronisation with Shopify and major eCommerce platforms for orders, inventory, and customer databases.",
        icon: "Share2"
      },
      {
        title: "Automated Customer Replies",
        description: "Instantaneous conversational replies configured for FAQs, store hours, shipping policies, and product recommendations.",
        icon: "Zap"
      },
      {
        title: "Cart Abandonment Automation",
        description: "Intelligent recovery nudges sent at optimized intervals with high open rates, boosting completed transactions by up to 35%.",
        icon: "ClockAlert"
      },
      {
        title: "Sales and Analytics",
        description: "Actionable performance metrics, conversion funnels, top-selling inventory analytics, and customer lifetime value reporting.",
        icon: "BarChart3"
      }
    ],
    metrics: [
      { label: "Average Message Open Rate", value: "98%" },
      { label: "Checkout Completion Lift", value: "+38%" },
      { label: "Customer Response Time", value: "< 2s" },
      { label: "Shopify Sync Accuracy", value: "99.9%" }
    ]
  }
];

