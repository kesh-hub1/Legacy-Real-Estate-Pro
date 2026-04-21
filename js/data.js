// Property Data with Coordinates and Naira Pricing
const PROPERTIES = [
  {
    id: 1,
    title: "Luxury Waterfront Villa",
    location: "Banana Island, Lagos",
    price: 850000000, // in Naira
    status: "For Sale",
    beds: 5,
    baths: 4,
    sqft: 8500,
    image: "https://images.unsplash.com/photo-1512917774080-9b274c90c146?auto=format&fit=crop&w=800&q=80",
    description: "Exquisite waterfront villa with private beach access, infinity pool, smart home automation, and premium finishes. Perfect for discerning buyers seeking luxury.",
    coordinates: { lat: 6.4307, lng: 3.4238 }, // Banana Island
    mapAddress: "Banana Island, Lagos",
    amenities: ["Private Beach", "Infinity Pool", "Smart Home", "Wine Cellar", "Home Theater", "Gym"],
    yearBuilt: 2020,
    type: "Villa",
    features: ["Private Beach Access", "Infinity Pool", "Smart Home", "Wine Cellar", "Home Theater", "Gym", "Guest House", "Garden"]
  },
  {
    id: 2,
    title: "Elegant Maitama Penthouse",
    location: "Maitama, Abuja",
    price: 420000000,
    status: "For Sale",
    beds: 4,
    baths: 3,
    sqft: 4200,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    description: "Modern penthouse with panoramic city views, rooftop terrace, premium security, and contemporary design. Located in Abuja's most exclusive neighborhood.",
    coordinates: { lat: 9.0765, lng: 7.3986 }, // Maitama, Abuja
    mapAddress: "Maitama, Abuja, Nigeria",
    amenities: ["Rooftop Terrace", "City Views", "24/7 Security", "Concierge", "Parking"],
    yearBuilt: 2021,
    type: "Penthouse",
    features: ["Rooftop Terrace", "Panoramic Views", "Smart Technology", "Concierge Service", "Secured Parking", "Swimming Pool Access"]
  },
  {
    id: 3,
    title: "Ikoyi Contemporary Apartment",
    location: "Ikoyi, Lagos",
    price: 280000000,
    status: "For Sale",
    beds: 3,
    baths: 2,
    sqft: 3200,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    description: "Stunning contemporary apartment with floor-to-ceiling windows, modern kitchen, and premium finishes. Close to Ikoyi's best restaurants and shops.",
    coordinates: { lat: 6.4678, lng: 3.4408 }, // Ikoyi
    mapAddress: "Ikoyi, Lagos, Nigeria",
    amenities: ["Modern Kitchen", "City Views", "Swimming Pool", "Gym", "Parking"],
    yearBuilt: 2022,
    type: "Apartment",
    features: ["Floor-to-Ceiling Windows", "Modern Kitchen", "Swimming Pool", "Gym Facility", "Secured Parking"]
  },
  {
    id: 4,
    title: "Victoria Island Mansion",
    location: "Victoria Island, Lagos",
    price: 620000000,
    status: "For Sale",
    beds: 6,
    baths: 5,
    sqft: 7200,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    description: "Grand mansion in prestigious Victoria Island. Featuring multiple living spaces, entertainment areas, and lush gardens. A true statement of luxury.",
    coordinates: { lat: 6.4355, lng: 3.4319 }, // Victoria Island
    mapAddress: "Victoria Island, Lagos, Nigeria",
    amenities: ["Spacious Grounds", "Multiple Lounges", "Home Office", "Entertainment Suite", "Garage"],
    yearBuilt: 2019,
    type: "Mansion",
    features: ["Multiple Living Spaces", "Entertainment Suite", "Lush Gardens", "Home Office", "Game Room", "Wine Cellar"]
  },
  {
    id: 5,
    title: "Lekki Townhouse Complex",
    location: "Lekki, Lagos",
    price: 185000000,
    status: "For Sale",
    beds: 3,
    baths: 2,
    sqft: 2800,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    description: "Modern townhouse in secure gated community. Features contemporary design, private garden, and excellent accessibility to Lekki's amenities.",
    coordinates: { lat: 6.4629, lng: 3.5623 }, // Lekki
    mapAddress: "Lekki, Lagos, Nigeria",
    amenities: ["Private Garden", "Secure Gate", "Parking", "Modern Design"],
    yearBuilt: 2023,
    type: "Townhouse",
    features: ["Private Garden", "Gated Community", "Modern Design", "Private Parking"]
  },
  {
    id: 6,
    title: "GRA Port Harcourt Estate",
    location: "Port Harcourt GRA, Port Harcourt",
    price: 195000000,
    status: "For Rent",
    beds: 4,
    baths: 3,
    sqft: 3500,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    description: "Beautiful residential estate property with mature landscaping. Perfect for families seeking a serene environment with modern amenities.",
    coordinates: { lat: 4.8271, lng: 7.0365 }, // Port Harcourt
    mapAddress: "Port Harcourt GRA, Port Harcourt, Nigeria",
    amenities: ["Landscaped Garden", "Security", "Parking", "Modern Fixtures"],
    yearBuilt: 2020,
    type: "Estate",
    features: ["Landscaped Garden", "24/7 Security", "Parking Facilities", "Modern Fixtures"]
  },
  {
    id: 7,
    title: "Abuja Wuse II Residence",
    location: "Wuse II, Abuja",
    price: 310000000,
    status: "For Sale",
    beds: 4,
    baths: 3,
    sqft: 3800,
    image: "https://images.unsplash.com/photo-1580828343064-fde4fc206bc6?auto=format&fit=crop&w=800&q=80",
    description: "Premium residential property in Wuse II with modern amenities and excellent location. Close to business district and shopping centers.",
    coordinates: { lat: 9.0820, lng: 7.4653 }, // Wuse II, Abuja
    mapAddress: "Wuse II, Abuja, Nigeria",
    amenities: ["Security System", "Parking", "Modern Furnishings", "Garden"],
    yearBuilt: 2021,
    type: "House",
    features: ["Security System", "Modern Furnishings", "Garden", "Parking"]
  },
  {
    id: 8,
    title: "Enugu Premium Apartment",
    location: "Independence Layout, Enugu",
    price: 125000000,
    status: "For Sale",
    beds: 3,
    baths: 2,
    sqft: 2600,
    image: "https://images.unsplash.com/photo-1613441881563-430f63602796?auto=format&fit=crop&w=800&q=80",
    description: "Spacious apartment in one of Enugu's most sought-after neighborhoods. Modern finishes and convenient access to all amenities.",
    coordinates: { lat: 6.4454, lng: 7.4952 }, // Enugu
    mapAddress: "Independence Layout, Enugu, Nigeria",
    amenities: ["Modern Kitchen", "Parking", "Security"],
    yearBuilt: 2022,
    type: "Apartment",
    features: ["Modern Kitchen", "Parking", "Security System"]
  }
];

// Format price to Naira currency
function formatNaira(amount) {
  return "₦" + amount.toLocaleString('en-NG');
}

// Get property by ID
function getPropertyById(id) {
  return PROPERTIES.find(p => p.id == id);
}

// Filter properties
function filterProperties(filters) {
  return PROPERTIES.filter(p => {
    if (filters.location && p.location !== filters.location) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (filters.status && p.status !== filters.status) return false;
    if (filters.minPrice && p.price < filters.minPrice) return false;
    if (filters.maxPrice && p.price > filters.maxPrice) return false;
    return true;
  });
}

// Get unique locations
function getUniqueLocations() {
  return [...new Set(PROPERTIES.map(p => p.location))];
}

// Get unique property types
function getUniqueTypes() {
  return [...new Set(PROPERTIES.map(p => p.type))];
}
