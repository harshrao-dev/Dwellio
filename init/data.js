const sampleListings = [
  {
    "title": "Cozy Beachfront Hut",
    "description": "Wake up to the sound of waves in this beautiful beachfront hut.",
    "image": {"url": "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2", "filename": "beach1.jpg"},
    "price": 2500, "location": "Goa", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [73.75, 15.30]}, "category": ["beach", "homestay"]
  },
  {
    "title": "Luxury Mountain Retreat",
    "description": "A quiet place in the snowy peaks.",
    "image": {"url": "https://images.unsplash.com/photo-1519681393784-d120267933ba", "filename": "mountain1.jpg"},
    "price": 8500, "location": "Manali", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [77.18, 32.23]}, "category": ["mountain", "luxury"]
  },
  {
    "title": "Modern City Apartment",
    "description": "Heart of the city with all modern amenities.",
    "image": {"url": "https://images.unsplash.com/photo-1502672260266-1c1de2d93688", "filename": "city1.jpg"},
    "price": 4000, "location": "Delhi", "country": "India", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [77.20, 28.61]}, "category": ["city"]
  },
  {
    "title": "Rustic Farmhouse",
    "description": "Experience nature with this organic farm stay.",
    "image": {"url": "https://images.unsplash.com/photo-1510798831971-661eb04b3739", "filename": "farm1.jpg"},
    "price": 5000, "location": "Lonavala", "country": "India", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [73.40, 18.75]}, "category": ["farmhouse"]
  },
  {
    "title": "Riverside Camping Tents",
    "description": "Adventure awaits at these riverside camps.",
    "image": {"url": "https://images.unsplash.com/photo-1504280145695-1f91c6e1ff28", "filename": "camp1.jpg"},
    "price": 1500, "location": "Rishikesh", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [78.26, 30.08]}, "category": ["camping"]
  },
  {
    "title": "Heritage Homestay",
    "description": "Live like royals in this ancient palace room.",
    "image": {"url": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267", "filename": "heritage1.jpg"},
    "price": 12000, "location": "Udaipur", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [73.68, 24.58]}, "category": ["luxury", "homestay"]
  },
  {
    "title": "Ocean Breeze Villa",
    "description": "Private pool and a stunning ocean view.",
    "image": {"url": "https://images.unsplash.com/photo-1540541338287-41700207dee6", "filename": "bali1.jpg"},
    "price": 15000, "location": "Bali", "country": "Indonesia", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [115.18, -8.40]}, "category": ["beach", "luxury"]
  },
  {
    "title": "Swiss Alps Cabin",
    "description": "Warm wooden cabin surrounded by snow.",
    "image": {"url": "https://images.unsplash.com/photo-1449844908441-8829872d2607", "filename": "alps1.jpg"},
    "price": 20000, "location": "Zermatt", "country": "Switzerland", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [7.74, 46.02]}, "category": ["mountain", "luxury"]
  },
  {
    "title": "Eiffel View Studio",
    "description": "Wake up to the Eiffel Tower from your balcony.",
    "image": {"url": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34", "filename": "paris1.jpg"},
    "price": 18000, "location": "Paris", "country": "France", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [2.35, 48.85]}, "category": ["city"]
  },
  {
    "title": "Jungle Safari Camp",
    "description": "Camp in the wild and see animals up close.",
    "image": {"url": "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7", "filename": "safari1.jpg"},
    "price": 6000, "location": "Jim Corbett", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [78.93, 29.53]}, "category": ["camping"]
  },
  {
    "title": "Goa Party Villa",
    "description": "Huge villa perfect for parties near Baga beach.",
    "image": {"url": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4", "filename": "goa2.jpg"},
    "price": 10000, "location": "Goa", "country": "India", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [73.76, 15.55]}, "category": ["beach", "luxury"]
  },
  {
    "title": "Shimla Apple Orchard",
    "description": "Stay between fresh apple orchards in Shimla.",
    "image": {"url": "https://images.unsplash.com/photo-1596423735880-5e26ecb4ab9e", "filename": "shimla1.jpg"},
    "price": 4000, "location": "Shimla", "country": "India", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [77.17, 31.10]}, "category": ["mountain", "farmhouse"]
  },
  {
    "title": "Mumbai Sea Link View",
    "description": "High rise apartment overlooking the ocean.",
    "image": {"url": "https://images.unsplash.com/photo-1567159664593-3665bc8db75a", "filename": "mumbai1.jpg"},
    "price": 8000, "location": "Mumbai", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [72.82, 18.97]}, "category": ["city", "luxury"]
  },
  {
    "title": "Coorg Coffee Estate",
    "description": "Smell the fresh coffee in this serene homestay.",
    "image": {"url": "https://images.unsplash.com/photo-1598091383021-15ddea10925d", "filename": "coorg1.jpg"},
    "price": 3500, "location": "Coorg", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [75.73, 12.33]}, "category": ["farmhouse", "homestay"]
  },
  {
    "title": "Desert Camp under Stars",
    "description": "Experience Rajasthan's dunes in a luxury tent.",
    "image": {"url": "https://images.unsplash.com/photo-1547234935-80b7145b0fa4", "filename": "jaisalmer1.jpg"},
    "price": 5500, "location": "Jaisalmer", "country": "India", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [70.91, 26.91]}, "category": ["camping", "luxury"]
  },
  {
    "title": "Jaipur Pink City Flat",
    "description": "Beautiful ethnic flat in the center of Jaipur.",
    "image": {"url": "https://images.unsplash.com/photo-1599661046289-e31897846e41", "filename": "jaipur1.jpg"},
    "price": 3000, "location": "Jaipur", "country": "India", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [75.78, 26.91]}, "category": ["city", "homestay"]
  },
  {
    "title": "Maldives Overwater Bungalow",
    "description": "Step directly into the ocean from your room.",
    "image": {"url": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8", "filename": "maldives1.jpg"},
    "price": 45000, "location": "Male", "country": "Maldives", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [73.50, 4.17]}, "category": ["beach", "luxury"]
  },
  {
    "title": "Aspen Ski Lodge",
    "description": "Ski-in, ski-out luxury lodge.",
    "image": {"url": "https://images.unsplash.com/photo-1542314831-c6a4d14effb3", "filename": "aspen1.jpg"},
    "price": 25000, "location": "Aspen", "country": "USA", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [-106.82, 39.19]}, "category": ["mountain", "luxury"]
  },
  {
    "title": "New York Penthouse",
    "description": "Skyline views from Central Park.",
    "image": {"url": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9", "filename": "nyc1.jpg"},
    "price": 30000, "location": "New York", "country": "USA", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [-74.00, 40.71]}, "category": ["city", "luxury"]
  },
  {
    "title": "Spiti Valley Homestay",
    "description": "Stay with locals in the cold desert.",
    "image": {"url": "https://images.unsplash.com/photo-1605649487212-4d4ce38d1c67", "filename": "spiti1.jpg"},
    "price": 1200, "location": "Kaza", "country": "India", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [78.07, 32.22]}, "category": ["mountain", "homestay"]
  },
  {
    "title": "Varkala Cliff House",
    "description": "Stunning views of the Arabian Sea from the cliff.",
    "image": {"url": "https://images.unsplash.com/photo-1582650536413-f9ce883df1e5", "filename": "varkala1.jpg"},
    "price": 3200, "location": "Varkala", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [76.70, 8.73]}, "category": ["beach", "homestay"]
  },
  {
    "title": "Nainital Lake View",
    "description": "Cozy room overlooking the Naini lake.",
    "image": {"url": "https://images.unsplash.com/photo-1593693395954-47f1d4314c9c", "filename": "nainital1.jpg"},
    "price": 4500, "location": "Nainital", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [79.46, 29.39]}, "category": ["mountain", "city"]
  },
  {
    "title": "Bangalore Tech Hub Studio",
    "description": "Perfect for business trips, near IT parks.",
    "image": {"url": "https://images.unsplash.com/photo-1588612502758-59cce32f8df8", "filename": "blr1.jpg"},
    "price": 2800, "location": "Bangalore", "country": "India", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [77.59, 12.97]}, "category": ["city"]
  },
  {
    "title": "Munnar Tea Garden Cottage",
    "description": "Wake up surrounded by lush green tea estates.",
    "image": {"url": "https://images.unsplash.com/photo-1594833215682-1d11bb746fbb", "filename": "munnar1.jpg"},
    "price": 5000, "location": "Munnar", "country": "India", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [77.06, 10.08]}, "category": ["farmhouse", "mountain"]
  },
  {
    "title": "Ladakh Star Gazing Camp",
    "description": "Clear skies and Milky Way views every night.",
    "image": {"url": "https://images.unsplash.com/photo-1510844355160-2ff507a75150", "filename": "ladakh1.jpg"},
    "price": 3000, "location": "Leh", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [77.58, 34.15]}, "category": ["camping", "mountain"]
  },
  {
    "title": "Goa Portuguese Villa",
    "description": "Historic villa with vintage furniture.",
    "image": {"url": "https://images.unsplash.com/photo-1583037189850-1921c54b9d5c", "filename": "goa3.jpg"},
    "price": 12000, "location": "Goa", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [73.82, 15.49]}, "category": ["beach", "luxury", "homestay"]
  },
  {
    "title": "Santorini White Cave",
    "description": "Iconic blue and white cave house with Aegean sea views.",
    "image": {"url": "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca", "filename": "santorini1.jpg"},
    "price": 28000, "location": "Santorini", "country": "Greece", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [25.43, 36.39]}, "category": ["beach", "luxury"]
  },
  {
    "title": "Kyoto Zen Garden Home",
    "description": "Traditional Japanese ryokan with a peaceful garden.",
    "image": {"url": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e", "filename": "kyoto1.jpg"},
    "price": 16000, "location": "Kyoto", "country": "Japan", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [135.76, 35.01]}, "category": ["city", "homestay"]
  },
  {
    "title": "London Thames Apartment",
    "description": "Modern apartment near the London Eye.",
    "image": {"url": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad", "filename": "london1.jpg"},
    "price": 22000, "location": "London", "country": "UK", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [-0.12, 51.50]}, "category": ["city"]
  },
  {
    "title": "Kasol Hippie Camp",
    "description": "Music, bonfires, and mountains.",
    "image": {"url": "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d", "filename": "kasol1.jpg"},
    "price": 1000, "location": "Kasol", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [77.31, 32.01]}, "category": ["camping", "mountain"]
  },
  {
    "title": "Gokarna Surf Shack",
    "description": "Learn to surf and chill on the beach.",
    "image": {"url": "https://images.unsplash.com/photo-1502680390469-be75c86b636f", "filename": "gokarna1.jpg"},
    "price": 1800, "location": "Gokarna", "country": "India", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [74.31, 14.53]}, "category": ["beach", "homestay"]
  },
  {
    "title": "Gulmarg Ski Resort",
    "description": "Premium resort with direct gondola access.",
    "image": {"url": "https://images.unsplash.com/photo-1614214532298-944a1b0213d2", "filename": "gulmarg1.jpg"},
    "price": 15000, "location": "Gulmarg", "country": "India", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [74.38, 34.04]}, "category": ["mountain", "luxury"]
  },
  {
    "title": "Kolkata Vintage Mansion",
    "description": "Old world charm in the city of joy.",
    "image": {"url": "https://images.unsplash.com/photo-1598320478096-7b2de1b50d53", "filename": "kolkata1.jpg"},
    "price": 3500, "location": "Kolkata", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [88.36, 22.57]}, "category": ["city", "homestay"]
  },
  {
    "title": "Wayanad Treehouse",
    "description": "Stay 50ft above ground in the jungle.",
    "image": {"url": "https://images.unsplash.com/photo-1587595431973-160d0d94add1", "filename": "wayanad1.jpg"},
    "price": 8000, "location": "Wayanad", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [76.08, 11.68]}, "category": ["farmhouse", "camping"]
  },
  {
    "title": "Pawna Lake Camping",
    "description": "Lakeside BBQ and tent stay.",
    "image": {"url": "https://images.unsplash.com/photo-1525811902-f2342640856e", "filename": "pawna1.jpg"},
    "price": 1500, "location": "Pune", "country": "India", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [73.47, 18.63]}, "category": ["camping"]
  },
  {
    "title": "Dubai Palm Marina",
    "description": "Ultra luxury apartment on the Palm Jumeirah.",
    "image": {"url": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c", "filename": "dubai1.jpg"},
    "price": 40000, "location": "Dubai", "country": "UAE", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [55.13, 25.11]}, "category": ["city", "luxury"]
  },
  {
    "title": "Amalfi Coast Villa",
    "description": "Italian villa with cliffside Mediterranean views.",
    "image": {"url": "https://images.unsplash.com/photo-1533090161767-e6ffed986c88", "filename": "amalfi1.jpg"},
    "price": 35000, "location": "Amalfi", "country": "Italy", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [14.60, 40.63]}, "category": ["beach", "luxury"]
  },
  {
    "title": "Mussoorie Clouds End",
    "description": "Quiet property at the edge of the mountains.",
    "image": {"url": "https://images.unsplash.com/photo-1626021644781-81d39b8bc738", "filename": "mussoorie1.jpg"},
    "price": 6000, "location": "Mussoorie", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [78.07, 30.45]}, "category": ["mountain"]
  },
  {
    "title": "Chennai ECR Beach House",
    "description": "Big pool and direct beach access.",
    "image": {"url": "https://images.unsplash.com/photo-1564501049412-61c2a3083791", "filename": "chennai1.jpg"},
    "price": 11000, "location": "Chennai", "country": "India", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [80.25, 12.91]}, "category": ["beach", "luxury"]
  },
  {
    "title": "Pondicherry French Quarter",
    "description": "Yellow walls and vintage vibes.",
    "image": {"url": "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1", "filename": "pondi1.jpg"},
    "price": 4000, "location": "Pondicherry", "country": "India", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [79.83, 11.93]}, "category": ["city", "homestay"]
  },
  {
    "title": "Andaman Scuba Lodge",
    "description": "Dive during the day, relax at night.",
    "image": {"url": "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f", "filename": "andaman1.jpg"},
    "price": 6500, "location": "Havelock", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [92.98, 11.97]}, "category": ["beach", "camping"]
  },
  {
    "title": "Darjeeling Tea Bungalow",
    "description": "Colonial era bungalow facing Kanchenjunga.",
    "image": {"url": "https://images.unsplash.com/photo-1544212501-447551ab93ab", "filename": "darjeeling1.jpg"},
    "price": 7500, "location": "Darjeeling", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [88.26, 27.04]}, "category": ["mountain", "farmhouse"]
  },
  {
    "title": "Pune Koregaon Park Suite",
    "description": "Luxurious suite near the best cafes.",
    "image": {"url": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2", "filename": "pune1.jpg"},
    "price": 5000, "location": "Pune", "country": "India", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [73.90, 18.53]}, "category": ["city"]
  },
  {
    "title": "Tawang Monastery Stay",
    "description": "Peaceful stay near the iconic monastery.",
    "image": {"url": "https://images.unsplash.com/photo-1574880595267-347b74f3ffcc", "filename": "tawang1.jpg"},
    "price": 2000, "location": "Tawang", "country": "India", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [91.86, 27.58]}, "category": ["mountain", "homestay"]
  },
  {
    "title": "Bikaner Desert Safari",
    "description": "Ride camels and sleep under the stars.",
    "image": {"url": "https://images.unsplash.com/photo-1516483638261-f40af5ffce50", "filename": "bikaner1.jpg"},
    "price": 3500, "location": "Bikaner", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [73.31, 28.02]}, "category": ["camping"]
  },
  {
    "title": "Alleppey Houseboat",
    "description": "Cruise the backwaters in a traditional boat.",
    "image": {"url": "https://images.unsplash.com/photo-1593693395954-47f1d4314c9c", "filename": "kerala1.jpg"},
    "price": 9000, "location": "Alleppey", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [76.33, 9.49]}, "category": ["luxury", "homestay"]
  },
  {
    "title": "Sydney Harbor View",
    "description": "See the Opera house from your living room.",
    "image": {"url": "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9", "filename": "sydney1.jpg"},
    "price": 26000, "location": "Sydney", "country": "Australia", "owner": "69c99088229bf311a2de458c",
    "geometry": {"type": "Point", "coordinates": [151.20, -33.86]}, "category": ["city", "luxury"]
  },
  {
    "title": "Tulum Jungle Treehouse",
    "description": "Eco-friendly stay deep in the Mexican jungle.",
    "image": {"url": "https://images.unsplash.com/photo-1510798831971-661eb04b3739", "filename": "tulum1.jpg"},
    "price": 14000, "location": "Tulum", "country": "Mexico", "owner": "69c6b9a198d7278d2a00a476",
    "geometry": {"type": "Point", "coordinates": [-87.46, 20.21]}, "category": ["beach", "camping"]
  },
  {
    "title": "Hampi Boulder Rest",
    "description": "Stay amidst the ancient ruins and boulders.",
    "image": {"url": "https://images.unsplash.com/photo-1600100397608-f010f41855a8", "filename": "hampi1.jpg"},
    "price": 2500, "location": "Hampi", "country": "India", "owner": "69c6c81fce746bd806e7058f",
    "geometry": {"type": "Point", "coordinates": [76.46, 15.33]}, "category": ["homestay"]
  },
  {
    "title": "Agra Taj View Room",
    "description": "Uninterrupted view of the Taj Mahal.",
    "image": {"url": "https://images.unsplash.com/photo-1548013146-72479768bada", "filename": "agra1.jpg"},
    "price": 5000, "location": "Agra", "country": "India", "owner": "69c8173614c6de595896f7d2",
    "geometry": {"type": "Point", "coordinates": [78.00, 27.17]}, "category": ["city"]
  }
];

module.exports = { data: sampleListings };