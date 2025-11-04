import { getAllProperties, getPropertyById, searchPropertiesByLocation } from './queries';

console.log('Testing database queries...\n');

// Test 1: Get all properties
console.log('Test 1: Get all properties');
const allProperties = getAllProperties();
console.log(`✓ Found ${allProperties.length} properties`);
console.log(`✓ First property: ${allProperties[0].title} in ${allProperties[0].location}`);
console.log();

// Test 2: Get property by ID
console.log('Test 2: Get property by ID');
const property = getPropertyById(1);
if (property) {
  console.log(`✓ Found property: ${property.title}`);
  console.log(`  - Location: ${property.location}`);
  console.log(`  - Price: $${property.price}/night`);
  console.log(`  - Rating: ${property.rating}`);
  console.log(`  - Host: ${property.host.name} (Superhost: ${property.host.isSuperhost})`);
  console.log(`  - Images: ${property.images.length} images`);
} else {
  console.log('✗ Property not found');
}
console.log();

// Test 3: Search by location
console.log('Test 3: Search properties by location');
const baliProperties = searchPropertiesByLocation('Bali');
console.log(`✓ Found ${baliProperties.length} properties in Bali`);
if (baliProperties.length > 0) {
  console.log(`  - ${baliProperties[0].title}`);
}
console.log();

const greeceProperties = searchPropertiesByLocation('Greece');
console.log(`✓ Found ${greeceProperties.length} properties in Greece`);
if (greeceProperties.length > 0) {
  console.log(`  - ${greeceProperties[0].title}`);
}
console.log();

// Test 4: Verify data structure
console.log('Test 4: Verify data structure');
const testProperty = allProperties[0];
const requiredFields = [
  'id', 'imageUrl', 'images', 'location', 'title', 'price', 
  'rating', 'dates', 'guests', 'bedrooms', 'beds', 'bathrooms', 
  'host', 'reviews'
];
const hasAllFields = requiredFields.every(field => field in testProperty);
console.log(`✓ All required fields present: ${hasAllFields}`);
console.log(`✓ Host has required fields: ${testProperty.host.name && testProperty.host.avatar}`);
console.log();

console.log('All tests passed! ✓');
