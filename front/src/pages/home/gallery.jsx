import React, { useState } from 'react';
import { Star, MapPin, Wifi, Car, Utensils, Waves, Dumbbell, Heart, X, Users, Calendar, DollarSign } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const hotels = [
	{
		id: 1,
		name: 'Sigiriya Rock Resort',
		type: 'Heritage Resort',
		location: 'Sigiriya',
		rating: 4.9,
		price: 'LKR 45,000/night',
		image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop',
		description:
			'Luxury resort with stunning views of the ancient Sigiriya Rock Fortress and surrounding wilderness.',
		amenities: [
			'Free WiFi',
			'Infinity Pool',
			'Spa & Wellness',
			'Wildlife Safari',
			'Fine Dining',
			'Cultural Tours',
		],
		rooms: 85,
		checkIn: '3:00 PM',
		checkOut: '11:00 AM',
		features: [
			'Panoramic views of Sigiriya Rock Fortress',
			'Private wildlife safari experiences',
			'Traditional Ayurvedic spa treatments',
			'Authentic Sri Lankan cuisine',
			'Guided cultural heritage tours',
		],
	},
	{
		id: 2,
		name: 'Tea Valley Lodge',
		type: 'Mountain Lodge',
		location: 'Nuwara Eliya',
		rating: 4.7,
		price: 'LKR 32,000/night',
		image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop',
		description:
			'Cozy mountain lodge surrounded by lush tea plantations and cool mountain air.',
		amenities: [
			'Free WiFi',
			'Tea Plantation Tours',
			'Fireplace',
			'Mountain Hiking',
			'Restaurant',
			'Garden Tours',
		],
		rooms: 45,
		checkIn: '4:00 PM',
		checkOut: '10:00 AM',
		features: [
			'Direct access to tea plantations',
			'Traditional colonial architecture',
			'Guided tea factory tours',
			'Wellness center with mountain views',
			'Local cuisine featuring Ceylon tea specialties',
		],
	},
	{
		id: 3,
		name: 'Colombo Heritage Hotel',
		type: 'Boutique Hotel',
		location: 'Colombo',
		rating: 4.6,
		price: 'LKR 28,000/night',
		image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
		description:
			'Elegant boutique hotel in the heart of Colombo with colonial charm and modern luxury.',
		amenities: [
			'Free WiFi',
			'Rooftop Bar',
			'Fitness Center',
			'Business Center',
			'Concierge',
			'Valet Parking',
		],
		rooms: 75,
		checkIn: '3:00 PM',
		checkOut: '12:00 PM',
		features: [
			'Rooftop terrace with city skyline views',
			'Art-filled lobby with local artist exhibitions',
			'Premium location near Galle Face Green',
			'24/7 fitness center with personal trainers',
			'Farm-to-table restaurant with Sri Lankan specialties',
		],
	},
	{
		id: 4,
		name: 'Yala Safari Lodge',
		type: 'Safari Lodge',
		location: 'Yala National Park',
		rating: 4.8,
		price: 'LKR 58,000/night',
		image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop',
		description:
			'Exclusive safari lodge offering wildlife viewing and luxury tent accommodations near Yala National Park.',
		amenities: [
			'All Inclusive',
			'Wildlife Safaris',
			'Spa',
			'Pool',
			'Observatory',
			'Cultural Tours',
		],
		rooms: 20,
		checkIn: '2:00 PM',
		checkOut: '11:00 AM',
		features: [
			'Luxury tented suites with private decks',
			'Daily wildlife safaris with expert guides',
			'Stargazing observatory with telescope',
			'Spa treatments using local ingredients',
			'Cultural experiences with local communities',
		],
	},
	{
		id: 5,
		name: 'Kandy Palace Hotel',
		type: 'Heritage Hotel',
		location: 'Kandy',
		rating: 4.5,
		price: 'LKR 24,000/night',
		image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop',
		description:
			'Restored colonial palace with opulent rooms and rich cultural heritage near Temple of the Tooth.',
		amenities: [
			'Free WiFi',
			'Cultural Tours',
			'Fine Dining',
			'Traditional Dance Shows',
			'Library',
			'Valet Service',
		],
		rooms: 120,
		checkIn: '3:00 PM',
		checkOut: '11:00 AM',
		features: [
			'Original colonial architecture and frescoes',
			'Guided cultural tours of Kandy',
			'Traditional Kandyan dance performances',
			'Authentic Sri Lankan restaurant',
			'Extensive library with local history',
		],
	},
	{
		id: 6,
		name: 'Galle Fort Resort',
		type: 'Heritage Resort',
		location: 'Galle',
		rating: 4.7,
		price: 'LKR 38,000/night',
		image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',
		description:
			'Luxurious heritage resort within the historic Galle Fort with colonial architecture and modern amenities.',
		amenities: [
			'Free WiFi',
			'Fort Tours',
			'Spa',
			'Pools',
			'Beach Access',
			'Traditional Dining',
		],
		rooms: 95,
		checkIn: '3:00 PM',
		checkOut: '12:00 PM',
		features: [
			'Traditional Dutch colonial architecture',
			'Multiple pools including infinity pool',
			'Fort walking tours with expert guides',
			'Beach activities and water sports',
			'Authentic Sri Lankan and international cuisine',
		],
	},
];

const travelPackages = [
	{
		id: 1,
		name: 'Cultural Triangle Adventure',
		type: 'Heritage Tour',
		location: 'Cultural Triangle',
		rating: 4.8,
		price: 'LKR 85,000',
		duration: '8 Days',
		image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600&h=400&fit=crop',
		description: 'Explore the ancient wonders of Sri Lanka including Sigiriya, Anuradhapura, and Polonnaruwa.',
		highlights: [
			'Sigiriya Rock Fortress & Lion\'s Paw',
			'Anuradhapura Sacred City',
			'Polonnaruwa Ancient Kingdom',
			'Dambulla Cave Temple',
		],
		inclusions: [
			'4-Star Hotel Accommodations',
			'Daily Breakfast & Dinner',
			'Professional Guide',
			'Air-Conditioned Transport',
			'Entrance Fees',
		],
		groupSize: 'Max 15 people',
		departureDates: ['2024-03-15', '2024-04-20', '2024-05-10'],
	},
	{
		id: 2,
		name: 'Tea Country Experience',
		type: 'Cultural Tour',
		location: 'Hill Country',
		rating: 4.7,
		price: 'LKR 65,000',
		duration: '6 Days',
		image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
		description: 'Immerse yourself in the rich tea culture of Sri Lanka\'s hill country.',
		highlights: [
			'Nuwara Eliya Tea Plantations',
			'Kandy Temple of the Tooth',
			'Ella Rock Hiking',
			'Tea Factory Tours',
		],
		inclusions: [
			'Plantation Bungalows',
			'All Meals Included',
			'Local Expert Guide',
			'Scenic Train Rides',
			'Cultural Experiences',
		],
		groupSize: 'Max 12 people',
		departureDates: ['2024-03-01', '2024-04-05', '2024-05-15'],
	},
	{
		id: 3,
		name: 'Wildlife Safari Adventure',
		type: 'Wildlife Tour',
		location: 'Yala & Udawalawe',
		rating: 4.9,
		price: 'LKR 95,000',
		duration: '5 Days',
		image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=600&h=400&fit=crop',
		description: 'Experience the ultimate wildlife adventure with leopards, elephants, and diverse birdlife.',
		highlights: [
			'Yala National Park Safari',
			'Udawalawe Elephant Gathering',
			'Bundala Bird Sanctuary',
			'Wildlife Photography',
		],
		inclusions: [
			'Safari Lodge Accommodations',
			'All Meals & Drinks',
			'Expert Safari Guide',
			'4x4 Safari Vehicle',
			'Park Entrance Fees',
		],
		groupSize: 'Max 8 people',
		departureDates: ['2024-06-01', '2024-07-15', '2024-08-20'],
	},
	{
		id: 4,
		name: 'Coastal Paradise Tour',
		type: 'Beach & Culture',
		location: 'Southern Coast',
		rating: 4.6,
		price: 'LKR 75,000',
		duration: '7 Days',
		image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
		description: 'Discover pristine beaches and colonial heritage along Sri Lanka\'s southern coast.',
		highlights: [
			'Galle Fort Walking Tour',
			'Mirissa Whale Watching',
			'Unawatuna Beach Relaxation',
			'Traditional Fishing Villages',
		],
		inclusions: [
			'Beachfront Resorts',
			'All-Inclusive Meals',
			'Water Sports Equipment',
			'Coastal Transfers',
			'Welcome Cocktail',
		],
		groupSize: 'Max 20 people',
		departureDates: ['2024-02-15', '2024-03-20', '2024-04-25'],
	},
	{
		id: 5,
		name: 'Adventure & Nature Tour',
		type: 'Adventure Tour',
		location: 'Central Highlands',
		rating: 4.5,
		price: 'LKR 55,000',
		duration: '6 Days',
		image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
		description: 'Explore the diverse landscapes from mountains to waterfalls in Sri Lanka\'s central highlands.',
		highlights: [
			'Adam\'s Peak Sunrise Trek',
			'World\'s End at Horton Plains',
			'Waterfall Adventures',
			'Mountain Hiking',
		],
		inclusions: [
			'Eco-Lodge Accommodations',
			'Most Meals Included',
			'Experienced Guide',
			'Transportation',
			'Adventure Activities',
		],
		groupSize: 'Max 10 people',
		departureDates: ['2024-05-01', '2024-06-10', '2024-07-20'],
	},
	{
		id: 6,
		name: 'Complete Sri Lanka Explorer',
		type: 'Comprehensive Tour',
		location: 'Island Wide',
		rating: 4.7,
		price: 'LKR 125,000',
		duration: '12 Days',
		image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop',
		description: 'Journey through the vibrant cultures and stunning landscapes of the entire island.',
		highlights: [
			'Cultural Triangle Heritage',
			'Hill Country Tea Estates',
			'Wildlife Safari Experience',
			'Coastal Beach Relaxation',
		],
		inclusions: [
			'Premium Hotels & Resorts',
			'Local Expert Guides',
			'All Transportation',
			'Cultural Experiences',
			'Adventure Activities',
		],
		groupSize: 'Max 15 people',
		departureDates: ['2024-04-01', '2024-05-15', '2024-06-30'],
	},
];

export default function Gallery() {
	const [selectedHotel, setSelectedHotel] = useState(null);
	const [selectedVehicle, setSelectedVehicle] = useState(null);
	const [selectedPackage, setSelectedPackage] = useState(null);
	const navigate = useNavigate();
	const location = useLocation();

	// Get search term from query string
	const searchParams = new URLSearchParams(location.search);
	const searchTerm = searchParams.get('search')?.toLowerCase() || '';

	// Filter hotels by name, location, type, or description
	const filteredHotels = hotels.filter(hotel =>
		hotel.name.toLowerCase().includes(searchTerm) ||
		hotel.location.toLowerCase().includes(searchTerm) ||
		hotel.type.toLowerCase().includes(searchTerm) ||
		hotel.description.toLowerCase().includes(searchTerm)
	);

	const getAmenityIcon = (amenity) => {
		switch (amenity.toLowerCase()) {
			case 'free wifi':
				return <Wifi className="w-4 h-4" />;
			case 'valet parking':
			case 'ski access':
				return <Car className="w-4 h-4" />;
			case 'fine dining':
			case 'restaurant':
			case 'traditional dining':
				return <Utensils className="w-4 h-4" />;
			case 'private beach':
			case 'pools':
			case 'pool':
			case 'water sports':
				return <Waves className="w-4 h-4" />;
			case 'fitness center':
				return <Dumbbell className="w-4 h-4" />;
			case 'spa':
				return <Heart className="w-4 h-4" />;
			default:
				return null;
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" style={{
			backgroundImage: 'url(/wheel1.jpg)',
			backgroundSize: 'cover',
			backgroundPosition: 'center',
			backgroundRepeat: 'no-repeat',
		}}>
			{/* Header */}
			<div className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 py-8">
					<div className="text-center">
						<h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
							Discover Sri Lanka's Finest Accommodations
						</h1>
						<p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
							From heritage resorts to tea plantation lodges, find the ideal
							accommodation for your Sri Lankan adventure
						</p>
					</div>
				</div>
			</div>

			{/* Hotels Grid */}
			<div className="max-w-7xl mx-auto px-4 py-12">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{filteredHotels.map((hotel) => (
						<div
							key={hotel.id}
							className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
							onClick={() => setSelectedHotel(hotel)}
						>
							<div className="relative">
								<img
									src={hotel.image}
									alt={hotel.name}
									className="w-full h-56 sm:h-64 object-cover"
								/>
								<div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700">
									{hotel.type}
								</div>
								<div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
									{hotel.price}
								</div>
							</div>

							<div className="p-6">
								<h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
									{hotel.name}
								</h3>

								<div className="flex items-center mb-3">
									<MapPin className="w-4 h-4 text-gray-500 mr-1" />
									<span className="text-gray-600 text-sm">
										{hotel.location}
									</span>
									<div className="flex items-center ml-auto">
										<Star className="w-4 h-4 text-yellow-400 fill-current" />
										<span className="text-sm font-medium ml-1">
											{hotel.rating}
										</span>
									</div>
								</div>

								<p className="text-gray-600 text-sm mb-4 line-clamp-2">
									{hotel.description}
								</p>

								<div className="flex flex-wrap gap-2 mb-4">
									{hotel.amenities.slice(0, 3).map((amenity, index) => (
										<span
											key={index}
											className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-lg text-xs"
										>
											{getAmenityIcon(amenity)}
											{amenity}
										</span>
									))}
									{hotel.amenities.length > 3 && (
										<span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-lg text-xs">
											+{hotel.amenities.length - 3} more
										</span>
									)}
								</div>

								<button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
									View Details
								</button>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Travel Packages Section */}
			<div className="max-w-7xl mx-auto px-4 py-12">
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
						Curated Sri Lankan Travel Experiences
					</h2>
					<p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto">
						Discover handpicked Sri Lankan experiences designed to create unforgettable memories
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{travelPackages.map((pkg) => (
						<div
							key={pkg.id}
							className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
							onClick={() => setSelectedPackage(pkg)}
						>
							<div className="relative">
								<img
									src={pkg.image}
									alt={pkg.name}
									className="w-full h-56 sm:h-64 object-cover"
								/>
								<div className="absolute top-4 left-4 bg-orange-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-white">
									{pkg.type}
								</div>
								<div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
									{pkg.price}
								</div>
								<div className="absolute bottom-4 left-4 bg-blue-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-white">
									{pkg.duration}
								</div>
							</div>

							<div className="p-6">
								<h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
									{pkg.name}
								</h3>

								<div className="flex items-center mb-3">
									<MapPin className="w-4 h-4 text-gray-500 mr-1" />
									<span className="text-gray-600 text-sm">
										{pkg.location}
									</span>
									<div className="flex items-center ml-auto">
										<Star className="w-4 h-4 text-yellow-400 fill-current" />
										<span className="text-sm font-medium ml-1">
											{pkg.rating}
										</span>
									</div>
								</div>

								<p className="text-gray-600 text-sm mb-4 line-clamp-2">
									{pkg.description}
								</p>

								<div className="flex items-center justify-between mb-4">
									<span className="text-sm text-gray-500">
										{pkg.groupSize}
									</span>
									<span className="text-sm font-medium text-blue-600">
										{pkg.inclusions.length} Inclusions
									</span>
								</div>

								<button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-medium hover:from-orange-600 hover:to-red-600 transition-all duration-200">
									View Package Details
								</button>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Hotel Detail Modal */}
			{selectedHotel && (
				<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
					<div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
						<div className="relative">
							<img
								src={selectedHotel.image}
								alt={selectedHotel.name}
								className="w-full h-72 sm:h-80 object-cover rounded-t-2xl"
							/>
							<button
								onClick={() => setSelectedHotel(null)}
								className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
							>
								<X className="w-5 h-5" />
							</button>
							<div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
								<span className="font-medium text-gray-800">
									{selectedHotel.type}
								</span>
							</div>
						</div>

						<div className="p-8">
							<div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
								<div>
									<h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
										{selectedHotel.name}
									</h2>
									<div className="flex items-center text-gray-600">
										<MapPin className="w-5 h-5 mr-2" />
										<span className="text-base md:text-lg">{selectedHotel.location}</span>
									</div>
								</div>
								<div className="text-left md:text-right">
									<div className="flex items-center mb-2">
										<Star className="w-5 h-5 text-yellow-400 fill-current mr-1" />
										<span className="text-lg md:text-xl font-bold">
											{selectedHotel.rating}
										</span>
									</div>
									<div className="text-xl md:text-2xl font-bold text-green-600">
										{selectedHotel.price}
									</div>
								</div>
							</div>

							<p className="text-gray-700 text-base md:text-lg mb-8 leading-relaxed">
								{selectedHotel.description}
							</p>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
								<div>
									<h3 className="text-xl font-bold text-gray-900 mb-4">
										Hotel Information
									</h3>
									<div className="space-y-3">
										<div className="flex items-center">
											<Users className="w-5 h-5 text-gray-500 mr-3" />
											<span>{selectedHotel.rooms} Rooms Available</span>
										</div>
										<div className="flex items-center">
											<Calendar className="w-5 h-5 text-gray-500 mr-3" />
											<span>Check-in: {selectedHotel.checkIn}</span>
										</div>
										<div className="flex items-center">
											<Calendar className="w-5 h-5 text-gray-500 mr-3" />
											<span>Check-out: {selectedHotel.checkOut}</span>
										</div>
									</div>
								</div>

								<div>
									<h3 className="text-xl font-bold text-gray-900 mb-4">
										Amenities
									</h3>
									<div className="grid grid-cols-2 gap-2">
										{selectedHotel.amenities.map((amenity, index) => (
											<span
												key={index}
												className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm"
											>
												{getAmenityIcon(amenity)}
												{amenity}
											</span>
										))}
									</div>
								</div>
							</div>

							<div className="flex flex-col md:flex-row gap-4">
								<button
									className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-medium md:text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
									onClick={() => navigate('/createemp')}
								>
									Book Now
								</button>
								<button className="flex-1 border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-medium md:text-lg hover:bg-blue-50 transition-all duration-200">
									Check Availability
								</button>
							</div>
						</div>
					</div>
				</div>
			)}

			{/* Travel Package Detail Modal */}
			{selectedPackage && (
				<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
					<div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
						<div className="relative">
							<img
								src={selectedPackage.image}
								alt={selectedPackage.name}
								className="w-full h-72 sm:h-80 object-cover rounded-t-2xl"
							/>
							<button
								onClick={() => setSelectedPackage(null)}
								className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
							>
								<X className="w-5 h-5" />
							</button>
							<div className="absolute bottom-4 left-4 bg-orange-500/90 backdrop-blur-sm px-4 py-2 rounded-full">
								<span className="font-medium text-white">
									{selectedPackage.type}
								</span>
							</div>
							<div className="absolute bottom-4 right-4 bg-blue-500/90 backdrop-blur-sm px-4 py-2 rounded-full">
								<span className="font-medium text-white">
									{selectedPackage.duration}
								</span>
							</div>
						</div>

						<div className="p-8">
							<div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
								<div>
									<h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
										{selectedPackage.name}
									</h2>
									<div className="flex items-center text-gray-600">
										<MapPin className="w-5 h-5 mr-2" />
										<span className="text-base md:text-lg">{selectedPackage.location}</span>
									</div>
								</div>
								<div className="text-left md:text-right">
									<div className="flex items-center mb-2">
										<Star className="w-5 h-5 text-yellow-400 fill-current mr-1" />
										<span className="text-lg md:text-xl font-bold">
											{selectedPackage.rating}
										</span>
									</div>
									<div className="text-xl md:text-2xl font-bold text-green-600">
										{selectedPackage.price}
									</div>
								</div>
							</div>

							<p className="text-gray-700 text-base md:text-lg mb-8 leading-relaxed">
								{selectedPackage.description}
							</p>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
								<div>
									<h3 className="text-xl font-bold text-gray-900 mb-4">
										Package Highlights
									</h3>
									<ul className="space-y-2">
										{selectedPackage.highlights.map((highlight, index) => (
											<li key={index} className="flex items-start">
												<div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
												<span className="text-gray-700">{highlight}</span>
											</li>
										))}
									</ul>
								</div>

								<div>
									<h3 className="text-xl font-bold text-gray-900 mb-4">
										What's Included
									</h3>
									<div className="grid grid-cols-1 gap-2">
										{selectedPackage.inclusions.map((inclusion, index) => (
											<span
												key={index}
												className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm"
											>
												<div className="w-2 h-2 bg-green-500 rounded-full"></div>
												{inclusion}
											</span>
										))}
									</div>
								</div>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
								<div className="bg-gray-50 p-4 rounded-lg">
									<div className="flex items-center mb-2">
										<Users className="w-5 h-5 text-gray-500 mr-2" />
										<span className="font-medium">Group Size</span>
									</div>
									<span className="text-gray-700">{selectedPackage.groupSize}</span>
								</div>
								<div className="bg-gray-50 p-4 rounded-lg">
									<div className="flex items-center mb-2">
										<Calendar className="w-5 h-5 text-gray-500 mr-2" />
										<span className="font-medium">Duration</span>
									</div>
									<span className="text-gray-700">{selectedPackage.duration}</span>
								</div>
								<div className="bg-gray-50 p-4 rounded-lg">
									<div className="flex items-center mb-2">
										<DollarSign className="w-5 h-5 text-gray-500 mr-2" />
										<span className="font-medium">Price</span>
									</div>
									<span className="text-gray-700">{selectedPackage.price}</span>
								</div>
							</div>

							<div className="mb-8">
								<h3 className="text-xl font-bold text-gray-900 mb-4">
									Available Departure Dates
								</h3>
								<div className="flex flex-wrap gap-2">
									{selectedPackage.departureDates.map((date, index) => (
										<span
											key={index}
											className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm"
										>
											{new Date(date).toLocaleDateString('en-US', {
												year: 'numeric',
												month: 'long',
												day: 'numeric'
											})}
										</span>
									))}
								</div>
							</div>

							<div className="flex flex-col md:flex-row gap-4">
								<button
									className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-medium md:text-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200"
									onClick={() => navigate('/createemp')}
								>
									Book This Package
								</button>
								<button className="flex-1 border-2 border-orange-500 text-orange-500 py-4 rounded-xl font-medium md:text-lg hover:bg-orange-50 transition-all duration-200">
									Request Customization
								</button>
							</div>
						</div>
					</div>
				</div>
			)}

			{/* Vehicle Rental Section */}
			<div className="mt-12 bg-white shadow-2xl rounded-2xl overflow-hidden">
				<div className="bg-gradient-to-r from-green-500 to-blue-400 p-6 flex items-center">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						className="h-10 w-10 mr-4 text-white"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M3 13l2-2m0 0l7-7 7 7M13 5v6h6"
						/>
					</svg>
					<h2 className="text-2xl font-bold text-white">Vehicle Rental</h2>
				</div>
				<div className="p-6 sm:p-8 space-y-4">
					<p className="text-gray-700 text-base md:text-lg mb-4">
						Need a ride for your trip? Book a vehicle with us!
					</p>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{/* Car */}
						<div className="bg-gray-50 p-4 rounded-lg shadow-inner flex flex-col items-center">
							<img
								src="/car3.jpg"
								alt="Car"
								className="h-20 w-32 object-contain mb-2"
							/>
							<div className="font-semibold text-gray-800">Car</div>
							<div className="text-gray-500 text-sm">Comfortable 4-seater</div>
							<button
								className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
								onClick={() =>
									setSelectedVehicle({
										name: 'Car',
										image: '/car3.jpg',
										description:
											'Comfortable 4-seater, air-conditioned, perfect for small families or business trips.',
										price: '$40/day',
										features: [
											'Air Conditioning',
											'Automatic/Manual',
											'Unlimited Mileage',
											'24/7 Roadside Assistance',
										],
									})
								}
							>
								Book Now
							</button>
						</div>
						{/* Van */}
						<div className="bg-gray-50 p-4 rounded-lg shadow-inner flex flex-col items-center">
							<img
								src="/Van.jpeg"
								alt="Van"
								className="h-20 w-32 object-contain mb-2"
							/>
							<div className="font-semibold text-gray-800">Van</div>
							<div className="text-gray-500 text-sm">Spacious 8-seater</div>
							<button
								className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
								onClick={() =>
									setSelectedVehicle({
										name: 'Van',
										image: '/Van.jpeg',
										description:
											'Spacious 8-seater van, ideal for group travel and family vacations.',
										price: '$60/day',
										features: [
											'Large Luggage Space',
											'Comfortable Seats',
											'AC',
											'Professional Driver Available',
										],
									})
								}
							>
								Book Now
							</button>
						</div>
						{/* Motor Bike */}
						<div className="bg-gray-50 p-4 rounded-lg shadow-inner flex flex-col items-center">
							<img
								src="/bike.jpeg"
								alt="Motor Bike"
								className="h-20 w-32 object-contain mb-2"
							/>
							<div className="font-semibold text-gray-800">Motor Bike</div>
							<div className="text-gray-500 text-sm">Fast and convenient for solo travel</div>
							<button
								className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
								onClick={() =>
									setSelectedVehicle({
										name: 'Motor Bike',
										image: '/bike.jpeg',
										description:
											'Fast and convenient for solo travel, great for city and countryside.',
										price: '$15/day',
										features: [
											'Helmet Included',
											'Fuel Efficient',
											'Easy Parking',
											'Flexible Rental Periods',
										],
									})
								}
							>
								Book Now
							</button>
						</div>
						{/* Bicycle */}
						<div className="bg-gray-50 p-4 rounded-lg shadow-inner flex flex-col items-center">
							<img
								src="/bicycle.jpeg"
								alt="Bicycle"
								className="h-20 w-32 object-contain mb-2"
							/>
							<div className="font-semibold text-gray-800">Bicycle</div>
							<div className="text-gray-500 text-sm">Eco-friendly and healthy option</div>
							<button
								className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
								onClick={() =>
									setSelectedVehicle({
										name: 'Bicycle',
										image: '/bicycle.jpeg',
										description:
											'Eco-friendly and healthy option, perfect for exploring at your own pace.',
										price: '$8/day',
										features: [
											'Helmet Included',
											'Lightweight',
											'Lock Provided',
											'Flexible Rental Periods',
										],
									})
								}
							>
								Book Now
							</button>
						</div>
						{/* Three Wheeler */}
						<div className="bg-gray-50 p-4 rounded-lg shadow-inner flex flex-col items-center">
							<img
								src="/threewheeler.jpeg"
								alt="Three Wheeler"
								className="h-20 w-32 object-contain mb-2"
							/>
							<div className="font-semibold text-gray-800">Three Wheeler</div>
							<div className="text-gray-500 text-sm">
								Perfect for city rides and short trips
							</div>
							<button
								className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
								onClick={() =>
									setSelectedVehicle({
										name: 'Three Wheeler',
										image: '/threewheeler.jpeg',
										description:
											'Perfect for city rides and short trips, easy to navigate through traffic.',
										price: '$12/day',
										features: [
											'Flexible Routes',
											'Affordable',
											'Driver Included',
											'Quick Booking',
										],
									})
								}
							>
								Book Now
							</button>
						</div>
						{/* Bus */}
						<div className="bg-gray-50 p-4 rounded-lg shadow-inner flex flex-col items-center">
							<img
								src="/bus.jpeg"
								alt="Bus"
								className="h-20 w-32 object-contain mb-2"
							/>
							<div className="font-semibold text-gray-800">Bus</div>
							<div className="text-gray-500 text-sm">
								Ideal for group travel and tours
							</div>
							<button
								className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
								onClick={() =>
									setSelectedVehicle({
										name: 'Bus',
										image: '/bus.jpeg',
										description:
											'Ideal for group travel and tours, comfortable and spacious.',
										price: '$120/day',
										features: [
											'Large Capacity',
											'AC',
											'Professional Driver',
											'Custom Routes',
										],
									})
								}
							>
								Book Now
							</button>
						</div>
					</div>
				</div>
			</div>
			{/* Vehicle Detail Modal */}
			{selectedVehicle && (
				<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
					<div className="bg-white rounded-2xl max-w-md w-full overflow-y-auto">
						<div className="relative">
							<img
								src={selectedVehicle.image}
								alt={selectedVehicle.name}
								className="w-full h-56 object-contain rounded-t-2xl bg-gray-100"
							/>
							<button
								onClick={() => setSelectedVehicle(null)}
								className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
							>
								<X className="w-5 h-5" />
							</button>
						</div>
						<div className="p-6">
							<h2 className="text-2xl font-bold text-gray-900 mb-2">
								{selectedVehicle.name}
							</h2>
							<div className="text-lg text-gray-700 mb-4">
								{selectedVehicle.description}
							</div>
							<div className="text-xl font-bold text-green-600 mb-4">
								{selectedVehicle.price}
							</div>
							<ul className="mb-6 space-y-2">
								{selectedVehicle.features.map((feature, idx) => (
									<li key={idx} className="flex items-center">
										<span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
										<span className="text-gray-700">{feature}</span>
									</li>
								))}
							</ul>
							<button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
								Proceed to Booking
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}