export type Product = {
    id: string;
    name: string;
    desc: string;
    price: number;
    rating: number;
    eta: string;
    image: string; // URL por ahora
    tags: string[];
};

export const products: Product[] = [
    {
        id: "1",
        name: "Tropical Mango Delight",
        desc: "Mango, pineapple & coconut milk topped with granola and chia.",
        price: 12.5,
        rating: 4.8,
        eta: "15–20 min",
        image: "https://plus.unsplash.com/premium_photo-1671559021800-6b9162ec628e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8VHJvcGljYWwlMjBNYW5nbyUyMGJvd2x8ZW58MHx8MHx8fDA%3D",
        tags: ["Bowls", "Popular"],
    },
    {
        id: "2",
        name: "Super Berry Bowl",
        desc: "Acai, blueberry and strawberry with extra granola.",
        price: 12.5,
        rating: 4.8,
        eta: "15–20 min",
        image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=1200&q=80",
        tags: ["Bowls"],
    },
    {
        id: "3",
        name: "Green Detox",
        desc: "Spinach, apple, kiwi and lime. Clean energy.",
        price: 8.0,
        rating: 4.6,
        eta: "10–15 min",
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=1200&q=80",
        tags: ["Smoothies"],
    },
    {
        id: "4",
        name: "Tropical Kiwi Bowl",
        desc: "Kiwi, pineapple & coconut milk topped with granola and chia.",
        price: 12.5,
        rating: 4.8,
        eta: "15–20 min",
        image: "https://images.unsplash.com/photo-1585849540407-2ddb0ecaf8ad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VHJvcGljYWwlMjBraXdpJTIwYm93bHxlbnwwfHwwfHx8MA%3D%3D",
        tags: ["Bowls"],
    },
    {
        id: "5",
        name: "Classic Avocado Toast",
        desc: "Sourdough bread, mashed avocado, red pepper flakes.",
        price: 9.5,
        rating: 4.7,
        eta: "10–15 min",
        image: "https://images.unsplash.com/photo-1541519527009-c2c9592476b9?auto=format&fit=crop&w=1200&q=80",
        tags: ["Snacks", "Popular"],
    },
    {
        id: "6",
        name: "Morning Brew Coffee",
        desc: "Freshly brewed artisan coffee.",
        price: 3.5,
        rating: 4.9,
        eta: "5–10 min",
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1200&q=80",
        tags: ["Coffee"],
    },
    {
        id: "7",
        name: "Berry Blast Smoothie",
        desc: "Mixed berries, yogurt, banana, and honey.",
        price: 7.5,
        rating: 4.6,
        eta: "5 min",
        image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=1200&q=80",
        tags: ["Smoothies"],
    },
    {
        id: "8",
        name: "Matcha Green Tea Latte",
        desc: "Premium matcha whisked with steamed oat milk.",
        price: 5.5,
        rating: 4.8,
        eta: "5–10 min",
        image: "https://images.unsplash.com/photo-1536617637071-c814b7e9a8f4?auto=format&fit=crop&w=1200&q=80",
        tags: ["Tea", "Hot Drinks"],
    },
    {
        id: "9",
        name: "Protien Power Salad",
        desc: "Quinoa, chickpeas, kale, and lemon dressing.",
        price: 11.0,
        rating: 4.5,
        eta: "10–15 min",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=1200&q=80",
        tags: ["Salads", "Healthy"],
    },
    {
        id: "10",
        name: "Blueberry Muffin",
        desc: "Freshly baked muffin with real blueberries.",
        price: 4.0,
        rating: 4.7,
        eta: "5 min",
        image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=1200&q=80",
        tags: ["Bakery", "Snacks"],
    },
    {
        id: "11",
        name: "Iced Cappuccino",
        desc: "Espresso, milk, and ice topped with foam.",
        price: 4.5,
        rating: 4.6,
        eta: "5 min",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1200&q=80",
        tags: ["Coffee", "Cold Drinks"],
    },
    {
        id: "12",
        name: "Spicy Tuna Wrap",
        desc: "Tuna, spicy mayo, lettuce, and cucumber in a wrap.",
        price: 10.5,
        rating: 4.4,
        eta: "10 min",
        image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=1200&q=80",
        tags: ["Wraps", "Lunch"],
    },
    {
        id: "13",
        name: "Citrus Vitamin C Juice",
        desc: "Fresh orange, lemon, and grapefruit juice.",
        price: 6.5,
        rating: 4.8,
        eta: "5 min",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1200&q=80",
        tags: ["Juice", "Drinks"],
    },
    {
        id: "14",
        name: "Choco Chip Cookie",
        desc: "Chewy chocolate chip cookie, warm and gooey.",
        price: 3.0,
        rating: 4.9,
        eta: "5 min",
        image: "https://images.unsplash.com/photo-1499636138143-6d04fcec9d5e?auto=format&fit=crop&w=1200&q=80",
        tags: ["Bakery", "Dessert"],
    },

];


export const tags = products.reduce((acc, product) => {
    product.tags.forEach((tag) => {
        if (!acc.includes(tag)) {
            acc.push(tag);
        }
    });
    return acc;
}, [] as string[]);
