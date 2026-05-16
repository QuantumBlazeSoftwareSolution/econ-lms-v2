import { db } from '../lib/db';
import { landingPageContentTable } from '../lib/db/schemas';
import { eq } from 'drizzle-orm';

const DEFAULT_BANNERS = [
    {
        id: 1,
        title: "2027 Theory Class",
        subtitle: "Admissions Now Open",
        description: "Join the most comprehensive Economics theory class in Sri Lanka.",
        color: "from-yellow-600 to-amber-800",
        image: "https://placehold.co/1920x600/1a1a1a/D4AF37/png?text=2027+Theory+Class+Started"
    },
    {
        id: 2,
        title: "Revision & Paper Class",
        subtitle: "Fast Track Your 'A'",
        description: "Intensive revision sessions focusing on past papers and model questions.",
        color: "from-blue-900 to-slate-900",
        image: "https://placehold.co/1920x600/0f172a/3b82f6/png?text=Revision+%26+Paper+Class"
    },
    {
        id: 3,
        title: "Free Seminar Series",
        subtitle: "Register Free",
        description: "Experience the quality of our teaching before you commit.",
        color: "from-emerald-900 to-green-950",
        image: "https://placehold.co/1920x600/064e3b/10b981/png?text=Free+Seminar+Series"
    },
    {
        id: 4,
        title: "LMS Mobile App",
        subtitle: "Learn Anywhere",
        description: "Download our new mobile app for seamless learning on the go.",
        color: "from-purple-900 to-indigo-950",
        image: "https://placehold.co/1920x600/312e81/818cf8/png?text=Download+Mobile+App"
    }
];

async function main() {
    console.log('Seeding banner data...');
    try {
        const existing = await db.query.landingPageContentTable.findFirst({
            where: eq(landingPageContentTable.section, 'banners')
        });

        if (existing) {
            await db.update(landingPageContentTable)
                .set({ content: DEFAULT_BANNERS })
                .where(eq(landingPageContentTable.section, 'banners'));
        } else {
            await db.insert(landingPageContentTable)
                .values({
                    section: 'banners',
                    content: DEFAULT_BANNERS
                });
        }
        console.log('Successfully seeded banner data!');
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
}

main();
