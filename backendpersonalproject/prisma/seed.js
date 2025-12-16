import prisma from '../src/config/prisma.config.js'
import bcrypt from 'bcryptjs'

const hashedPassword = bcrypt.hashSync('123456', 10)

const userData = [
 { firstName: 'Andy', lastName: 'Codecamp', password: hashedPassword, email: 'andy@ggg.mail',mobile: '4444444444'}, 
 { firstName: 'Bobby', lastName: 'Codecamp', password: hashedPassword, email: 'bobby@ggg.mail',mobile: '3333333333'},
 { firstName: 'Candy', lastName: 'Codecamp', password: hashedPassword, email: 'candy@ggg.mail',mobile: '1111111111'},
 { firstName: 'Danny', lastName: 'Codecamp', password: hashedPassword, email: 'dandy@ggg.mail',mobile: '2222222222'}
]

const restaurantData = [
    {name: 'Royal Thai Palace', address : 'Sukhumvit, Bangkok'},
    {name: 'Ocean Seafood Buffet', address : 'Sathorn, Bangkok'},
    {name: 'Sakura Japanese Grill', address : 'Thonglor, Bangkok'},
    {name: 'La Cucina Italiana', address : 'Silom, Bangkok'},
    {name: 'Prime Steakhouse', address : 'Asoke, Bangkok'},
    {name: 'International Feast', address : 'Ratchadamri, Bangkok'},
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
