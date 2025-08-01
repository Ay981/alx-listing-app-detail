import { PropertyProps } from "../interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Modern Loft",
    rating: 4.8,
    address: { city: "Berlin", country: "Germany" },
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    images: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
    ],
    description: "A beautiful modern loft in the heart of Berlin. Spacious, bright, and fully equipped for a comfortable stay.",
    category: ["WiFi", "Kitchen", "Washer", "Heating", "Coffee maker"],
    price: 120,
    reviews: [
      {
        name: "Alice",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
        rating: 5,
        comment: "Amazing place! Super clean and great location."
      },
      {
        name: "Bob",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
        rating: 4,
        comment: "Very comfortable and stylish. Would stay again."
      }
    ]
  },
  // Add more sample properties as needed
];
