const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
    // 1. Create CEO
    const ceo = await prisma.user.upsert({
        where: { email: 'ceo@strucureo.com' },
        update: {},
        create: {
            email: 'ceo@strucureo.com',
            password: 'password123', // In real app, hash this!
            name: 'Richard H.',
            role: 'CEO',
            avatar: 'https://ui-avatars.com/api/?name=CEO&background=ef4444&color=fff'
        },
    })

    // 2. Create Manager
    const manager = await prisma.user.upsert({
        where: { email: 'manager@strucureo.com' },
        update: {},
        create: {
            email: 'manager@strucureo.com',
            password: 'password123',
            name: 'Alice M.',
            role: 'MANAGER',
            avatar: 'https://ui-avatars.com/api/?name=Alice+M&background=random'
        },
    })

    // 3. Create Team Lead
    const teamLead = await prisma.user.upsert({
        where: { email: 'lead@strucureo.com' },
        update: {},
        create: {
            email: 'lead@strucureo.com',
            password: 'password123',
            name: 'Sarah J.',
            role: 'TEAM_LEAD',
            avatar: 'https://ui-avatars.com/api/?name=Sarah+J&background=random'
        },
    })

    // 4. Create Worker
    const worker = await prisma.user.upsert({
        where: { email: 'worker@strucureo.com' },
        update: {},
        create: {
            email: 'worker@strucureo.com',
            password: 'password123',
            name: 'Dave C.',
            role: 'WORKER',
            avatar: 'https://ui-avatars.com/api/?name=Dave+C&background=random'
        },
    })

    // 5. Create Client
    const client = await prisma.user.upsert({
        where: { email: 'client@acme.com' },
        update: {},
        create: {
            email: 'client@acme.com',
            password: 'password123',
            name: 'John Doe',
            role: 'CLIENT',
            avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=random'
        },
    })

    console.log({ ceo, manager, teamLead, worker, client })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
