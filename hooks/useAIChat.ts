import { useState } from 'react';

interface AppPreview {
  type: string;
  title: string;
  description: string;
  features: string[];
  colors: {
    primary: string;
    secondary: string;
    background: string;
  };
  screens: {
    name: string;
    description: string;
  }[];
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  appPreview?: AppPreview;
}

// --- Локальная генерация превью по ключевым словам ---
const generateAppPreview = (userPrompt: string): AppPreview | null => {
  const lowerPrompt = userPrompt.toLowerCase();

  if (lowerPrompt.includes('taxi') || lowerPrompt.includes('ride') || lowerPrompt.includes('uber')) {
    return {
      type: 'Taxi Booking',
      title: 'RideNow',
      description: 'Quick and reliable taxi booking at your fingertips',
      features: [
        'Real-time driver tracking',
        'Multiple payment options',
        'Fare estimation',
        'Driver ratings & reviews',
        'Ride history',
      ],
      colors: {
        primary: '#3B82F6',
        secondary: '#10B981',
        background: '#F9FAFB',
      },
      screens: [
        { name: 'Home', description: 'Map view with pickup location' },
        { name: 'Ride Booking', description: 'Enter destination and choose vehicle' },
        { name: 'Active Ride', description: 'Track driver in real-time' },
        { name: 'Payment', description: 'Complete payment securely' },
      ],
    };
  }

  if (lowerPrompt.includes('fitness') || lowerPrompt.includes('workout') || lowerPrompt.includes('exercise')) {
    return {
      type: 'Fitness Tracker',
      title: 'FitLife',
      description: 'Your personal fitness companion for a healthier lifestyle',
      features: [
        'Workout tracking',
        'Calorie counter',
        'Progress analytics',
        'Custom workout plans',
        'Social challenges',
      ],
      colors: {
        primary: '#EF4444',
        secondary: '#F59E0B',
        background: '#F9FAFB',
      },
      screens: [
        { name: 'Dashboard', description: 'Daily activity overview' },
        { name: 'Workouts', description: 'Browse and start exercises' },
        { name: 'Nutrition', description: 'Track meals and calories' },
        { name: 'Progress', description: 'View charts and achievements' },
      ],
    };
  }

  if (lowerPrompt.includes('food') || lowerPrompt.includes('delivery') || lowerPrompt.includes('restaurant')) {
    return {
      type: 'Food Delivery',
      title: 'QuickEats',
      description: 'Delicious food delivered to your doorstep',
      features: [
        'Browse nearby restaurants',
        'Real-time order tracking',
        'Multiple cuisine options',
        'Scheduled delivery',
        'Favorites & reordering',
      ],
      colors: {
        primary: '#F59E0B',
        secondary: '#EF4444',
        background: '#F9FAFB',
      },
      screens: [
        { name: 'Explore', description: 'Discover restaurants nearby' },
        { name: 'Menu', description: 'Browse items and add to cart' },
        { name: 'Cart', description: 'Review order and checkout' },
        { name: 'Tracking', description: 'Track your delivery' },
      ],
    };
  }

  if (lowerPrompt.includes('social') || lowerPrompt.includes('chat') || lowerPrompt.includes('messaging')) {
    return {
      type: 'Social Network',
      title: 'ConnectHub',
      description: 'Stay connected with friends and family',
      features: [
        'Real-time messaging',
        'Photo & video sharing',
        'Stories & posts',
        'Group conversations',
        'Video calls',
      ],
      colors: {
        primary: '#8B5CF6',
        secondary: '#EC4899',
        background: '#F9FAFB',
      },
      screens: [
        { name: 'Feed', description: 'See posts from connections' },
        { name: 'Messages', description: 'Chat with friends' },
        { name: 'Profile', description: 'View and edit your profile' },
        { name: 'Notifications', description: 'Stay updated on activity' },
      ],
    };
  }

  if (lowerPrompt.includes('shop') || lowerPrompt.includes('ecommerce') || lowerPrompt.includes('store')) {
    return {
      type: 'E-Commerce',
      title: 'ShopHub',
      description: 'Shop your favorite products with ease',
      features: [
        'Product catalog',
        'Search & filters',
        'Wishlist',
        'Secure checkout',
        'Order tracking',
      ],
      colors: {
        primary: '#06B6D4',
        secondary: '#8B5CF6',
        background: '#F9FAFB',
      },
      screens: [
        { name: 'Home', description: 'Featured products and deals' },
        { name: 'Browse', description: 'Search and filter products' },
        { name: 'Product Details', description: 'View item information' },
        { name: 'Checkout', description: 'Complete your purchase' },
      ],
    };
  }

  return {
    type: 'Custom App',
    title: 'MyApp',
    description: 'A custom mobile application tailored to your needs',
    features: [
      'User-friendly interface',
      'Cross-platform support',
      'Real-time updates',
      'Secure authentication',
      'Push notifications',
    ],
    colors: {
      primary: '#3B82F6',
      secondary: '#10B981',
      background: '#F9FAFB',
    },
    screens: [
      { name: 'Home', description: 'Main dashboard view' },
      { name: 'Content', description: 'Core functionality' },
      { name: 'Settings', description: 'App preferences' },
      { name: 'Profile', description: 'User account' },
    ],
  };
};

// --- Основной хук ---
export function useAIChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
const [html,setHtml]=useState('')
  const sendMessage = async (content: string) => {
    const userMessage: Message = { role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      // Локальное превью по ключевым словам
      const preview = generateAppPreview(content);

      // Запрос к локальному backend (OpenRouter → Claude/GPT)
      const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: content }),
      });

      const html1 = await response.text();
      console.log(html1)
      setHtml(html1)
      // так как сервер возвращает HTML, уберем теги чтобы достать чистый текст
      const cleaned = html1.replace(/<[^>]+>/g, "");

      const assistantMessage: Message = {
        role: 'assistant',
        content: cleaned,
        appPreview: preview || undefined,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error("Chat error:", err);
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: "⚠️ Error contacting AI service" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return { messages, sendMessage, loading, html};
}
