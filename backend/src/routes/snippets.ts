import { Router } from 'express';
import { prisma } from '../index';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const snippets = await prisma.savedAlgorithm.findMany({
            include: { user: true }
        });
        res.json(snippets);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    const { title, code, language, userId } = req.body;
    try {
        // Assuming user exists, otherwise create a mock user or handle auth
        let user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            user = await prisma.user.create({
                data: {
                    id: userId,
                    email: `mock_${Date.now()}@example.com`,
                    password: 'mockpassword'
                }
            });
        }

        const snippet = await prisma.savedAlgorithm.create({
            data: {
                title,
                code,
                language,
                userId: user.id
            }
        });
        res.json(snippet);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
