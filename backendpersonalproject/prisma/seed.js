import prisma from '../src/config/prisma.config.js'
import bcrypt from 'bcryptjs'

const hashedPassword = bcrypt.hashSync('123456', 10)

const userData = [
 { firstName: 'Andy', lastName: 'Codecamp', password: hashedPassword, email: 'andy@ggg.mail',mobile: '4444444444'}, 
 { firstName: 'Bobby', lastName: 'Codecamp', password: hashedPassword, email: 'bobby@ggg.mail',mobile: '3333333333'},
 { firstName: 'Candy', lastName: 'Codecamp', password: hashedPassword, email: 'candy@ggg.mail',mobile: '1111111111'},
 { firstName: 'Danny', lastName: 'Codecamp', password: hashedPassword, email: 'dandy@ggg.mail',mobile: '2222222222'}
]

async function seedDB() {
 await prisma.user.createMany({ data: userData, skipDuplicates: true })
}

seedDB().then(console.log('DB Seed successful'))
 .catch(console.log)
 .finally(prisma.$disconnect())
