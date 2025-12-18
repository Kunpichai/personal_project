import prisma from '../src/config/prisma.config.js'
import bcrypt from 'bcryptjs'

const hashedPassword = bcrypt.hashSync('123456', 10)

const userData = [
 { firstName: 'Andy', lastName: 'Codecamp', password: hashedPassword, email: 'andy@ggg.mail',mobile: '4444444444'}, 
 { firstName: 'Bobby', lastName: 'Codecamp', password: hashedPassword, email: 'bobby@ggg.mail',mobile: '3333333333',role: ADMIN},
 { firstName: 'Candy', lastName: 'Codecamp', password: hashedPassword, email: 'candy@ggg.mail',mobile: '1111111111'},
 { firstName: 'Danny', lastName: 'Codecamp', password: hashedPassword, email: 'dandy@ggg.mail',mobile: '2222222222'}
]

const restaurantData = [
    {name: 'Royal Thai Palace', address : 'Sukhumvit, Bangkok',  cuisine: 'Thai',image: 'https://images.unsplash.com/photo-1624726096568-b4cc4806fd7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGFpJTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc2MjMzMTQyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',description: 'Experience authentic Thai cuisine in an elegant setting. Our buffet features over 50 traditional dishes prepared by award-winning chefs.' },
    {name: 'Ocean Seafood Buffet', address : 'Sathorn, Bangkok', cuisine: 'Seafood', image: 'https://images.unsplash.com/photo-1729708475294-fb3be3809dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwYnVmZmV0fGVufDF8fHx8MTc2MjQwNjIwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',description: 'Fresh seafood buffet with daily catches from local markets. Specializing in premium oysters, crabs, and lobsters.'},
    {name: 'Sakura Japanese Grill', address : 'Thonglor, Bangkok',cuisine: 'Japanese',image: 'https://images.unsplash.com/photo-1568018508399-e53bc8babdde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzYyMzk3ODI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',description: 'Authentic Japanese buffet featuring fresh sushi, premium wagyu beef, and traditional grilled items.',},
    {name: 'La Cucina Italiana', address : 'Silom, Bangkok', cuisine: 'Italian', image: 'https://images.unsplash.com/photo-1532117472055-4d0734b51f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3NjIzNDQyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',description: 'Rustic Italian buffet with homemade pasta, wood-fired pizzas, and authentic Italian flavors.'},
    {name: 'Prime Steakhouse', address : 'Asoke, Bangkok',cuisine: 'Steakhouse',image: 'https://images.unsplash.com/photo-1673081760594-828ed9f8d0f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVha2hvdXNlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYyNDA2MjAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',description: 'Premium steakhouse buffet featuring the finest cuts of meat, grilled to perfection.'},
    {name: 'International Feast', address : 'Ratchadamri, Bangkok',cuisine: 'International',image: 'https://images.unsplash.com/photo-1690299564210-ff855826b278?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWZmZXQlMjBmb29kJTIwc3ByZWFkfGVufDF8fHx8MTc2MjMyNDY4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',description: 'World cuisine buffet featuring dishes from around the globe in a luxurious setting.'},
]

const packageData = [
    
    { name: 'Lunch Buffet', price: '599', total_package: 50, restaurantId: 1 },
    { name: 'Dinner Buffet', price: '899', total_package: 80, restaurantId: 1 },
    { name: 'Weekend Premium', price: '1299', total_package: 80, restaurantId: 1 },
    
    {  name: 'Seafood Lunch', price: '799', total_package: 80, restaurantId: 2 },
    {  name: 'Premium Seafood', price: '1499', total_package: 80, restaurantId: 2 },
    {  name: 'VIP Ocean Experience', price: '2499', total_package: 80, restaurantId: 2 },
    
    { name: 'Lunch Set', price: '699', total_package: 80, restaurantId: 3 },
    { name: 'Yakiniku Dinner', price: '1199',  total_package: 80, restaurantId: 3 },
    { name: 'Omakase Buffet', price: '1999', total_package: 80, restaurantId: 3 },
    

    { name: 'Italian Lunch', price: '549', total_package: 40, restaurantId: 4 },
    { name: 'Dinner Italiano', price: '999', total_package: 40, restaurantId: 4 },
    { name: 'Famiglia Feast', price: '1599', total_package: 40, restaurantId: 4 },
    

    { name: 'Lunch Grill', price: '899', total_package: 20, restaurantId: 5 },
    { name: 'Premium Steaks', price: '1699',  total_package: 60, restaurantId: 5 },
    { name: "Butcher's Selection", price: '2299',  total_package: 60, restaurantId: 5 },

    
    { name: 'World Lunch', price: '799',  total_package: 40, restaurantId: 6 },
    { name: 'Global Dinner ', price: '1399',  total_package: 40, restaurantId: 6 },
    { name: "Luxury Worldwide", price: '2199',  total_package: 40, restaurantId: 6 },
]

async function seedDB() {
    console.log("Starting DB Seeding...")

    await prisma.user.createMany({ data: userData, skipDuplicates: true })
    console.log("Users seeded.")

    await prisma.restaurant.createMany({ data: restaurantData, skipDuplicates: true })
    console.log("Restaurants seeded.")

    await prisma.package.createMany({ data: packageData, skipDuplicates: true })
    console.log("Packages seeded.")
    
    console.log("DB Seeding successful!")
}

seedDB()
    .catch((e) => {
        console.error("DB Seed Error:", e)
        process.exit(1) 
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
