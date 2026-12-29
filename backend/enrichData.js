const fs = require('fs');

const rawData = fs.readFileSync('templeDataLocal.json', 'utf8');
const temples = JSON.parse(rawData);

const categories = ['Shiva', 'Vishnu', 'Devi', 'Ganesha', 'Jain', 'Other'];
const statesList = [
  'Uttar Pradesh', 'Uttarakhand', 'Odisha', 'Tamil Nadu', 'Gujarat',
  'Madhya Pradesh', 'Jammu and Kashmir', 'Maharashtra', 'Punjab',
  'Delhi', 'Andhra Pradesh', 'Karnataka', 'Rajasthan', 'Kerala', 'Bihar', 'Assam'
];

const nearbyHotels = [
  { name: 'Hotel Divine', distance: '500m', rating: 4.2, priceRange: '₹1500 - ₹3000' },
  { name: 'Pilgrim Rest', distance: '1.2km', rating: 4.5, priceRange: '₹2000 - ₹4500' }
];

const nearbyFood = [
  { name: 'Pure Veg Bhojnalaya', distance: '200m', rating: 4.0, type: 'Restaurant' },
  { name: 'Sagar Ratna', distance: '1km', rating: 4.3, type: 'Restaurant' }
];

const nearbyParking = [
  { name: 'Temple Main Parking', distance: '300m', capacity: '200 Cars', isPaid: true }
];

const travelOptions = {
  airport: { name: 'Nearest Domestic Airport', distance: '45 km' },
  railway: { name: 'Main City Railway Station', distance: '12 km' },
  bus: { name: 'City Bus Stand', distance: '5 km' }
};

const enriched = temples.map(t => {
  const parts = t.location.split(',').map(s => s.trim());
  let city = parts[0];
  let state = parts.length > 1 ? parts[1] : statesList[Math.floor(Math.random() * statesList.length)];
  
  if (state === 'Jammu and Kahsmir') state = 'Jammu and Kashmir';
  if (city === 'Delhi') state = 'Delhi';
  if (city === 'Somnath Gujarat') { city = 'Somnath'; state = 'Gujarat'; }

  let category = 'Other';
  if (t.templeName.includes('Ram') || t.templeName.includes('Balaji') || t.templeName.includes('Krishna')) category = 'Vishnu';
  else if (t.templeName.includes('Vishwanath') || t.templeName.includes('Mahadev') || t.templeName.includes('Somnath')) category = 'Shiva';
  else if (t.templeName.includes('Devi') || t.templeName.includes('Kamakhya') || t.templeName.includes('Meenakshi')) category = 'Devi';
  else if (t.templeName.includes('Jain')) category = 'Jain';
  else if (t.templeName.includes('Siddhivinayak')) category = 'Ganesha';

  return {
    ...t,
    city,
    state,
    category,
    rating: (Math.random() * (5.0 - 4.0) + 4.0).toFixed(1),
    totalVisitors: Math.floor(Math.random() * 5000000) + 100000,
    description: `The sacred ${t.templeName} located in ${city}, ${state} is one of the most revered pilgrimage sites in India. Millions of devotees visit annually to seek blessings.`,
    nearbyServices: {
      hotels: nearbyHotels,
      food: nearbyFood,
      parking: nearbyParking
    },
    travelOptions: travelOptions
  };
});

fs.writeFileSync('templeDataLocal.json', JSON.stringify(enriched, null, 2));
console.log('Successfully enriched temple data.');
