
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Start seeding free resources...');

    const resources = [
        {
            title: 'Introduction to Microeconomics',
            type: 'VIDEO',
            url: 'https://www.youtube.com/watch?v=kYOpJ1h7UaY', // Sample YouTube video
            description: 'A comprehensive introduction to the fundamental concepts of microeconomics.',
            views: 120,
        },
        {
            title: 'Market Equilibrium Explained',
            type: 'VIDEO',
            url: 'https://www.youtube.com/watch?v=7eZ0pP_5b8s', // Sample YouTube video
            description: 'Understanding how supply and demand interact to determine market equilibrium.',
            views: 85,
        },
        {
            title: '2023 A/L Economics Past Paper',
            type: 'PAST_PAPER',
            url: 'https://www.doenets.lk/exam/uploads/past_papers/2023/AL/Economics_I.pdf', // Example link
            description: 'Complete past paper for the 2023 Advanced Level Economics examination.',
            views: 200,
        },
        {
            title: 'Demand and Supply Notes',
            type: 'PDF',
            url: 'https://www.example.com/demand-supply-notes.pdf', // Placeholder
            description: 'Concise study notes covering the laws of demand and supply.',
            views: 150,
        },
        {
            title: 'Elasticity Practice Quiz',
            type: 'QUIZ',
            url: 'https://docs.google.com/forms/d/e/1FAIpQLSfD_XqX-X-X-X-X-X/viewform', // Placeholder Google Form
            description: 'Test your understanding of price elasticity of demand and supply.',
            views: 50,
        },
    ];

    for (const resource of resources) {
        await (prisma as any).freeResource.create({
            data: resource,
        });
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
