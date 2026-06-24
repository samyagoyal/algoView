import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// Get all blogs
router.get('/', async (req: Request, res: Response): Promise<any> => {
    try {
        const blogs = await prisma.blog.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                author: {
                    select: { id: true, email: true }
                }
            }
        });
        return res.json({ blogs });
    } catch (error) {
        console.error('Error fetching blogs:', error);
        return res.status(500).json({ error: 'Failed to fetch blogs' });
    }
});

// Get a single blog by ID
router.get('/:id', async (req: Request, res: Response): Promise<any> => {
    try {
        const blog = await prisma.blog.findUnique({
            where: { id: req.params.id as string },
            include: {
                author: {
                    select: { id: true, email: true }
                }
            }
        });
        
        if (!blog) {
            return res.status(404).json({ error: 'Blog not found' });
        }
        
        return res.json({ blog });
    } catch (error) {
        console.error('Error fetching blog:', error);
        return res.status(500).json({ error: 'Failed to fetch blog' });
    }
});

// Create a new blog (Protected)
router.post('/', authenticateToken, async (req: AuthRequest, res: Response): Promise<any> => {
    try {
        const { title, content } = req.body;
        
        if (!title || !content) {
            return res.status(400).json({ error: 'Title and content are required' });
        }
        
        if (!req.user || !req.user.userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const blog = await prisma.blog.create({
            data: {
                title,
                content,
                authorId: req.user.userId
            }
        });

        return res.status(201).json({ blog });
    } catch (error) {
        console.error('Error creating blog:', error);
        return res.status(500).json({ error: 'Failed to create blog' });
    }
});

// Delete a blog (Protected, Author only)
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response): Promise<any> => {
    try {
        const id = req.params.id as string;
        
        if (!req.user || !req.user.userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        
        const blog = await prisma.blog.findUnique({ where: { id } });
        if (!blog) {
            return res.status(404).json({ error: 'Blog not found' });
        }
        
        if (blog.authorId !== req.user.userId) {
            return res.status(403).json({ error: 'You do not have permission to delete this blog' });
        }
        
        await prisma.blog.delete({ where: { id } });
        return res.json({ success: true, message: 'Blog deleted successfully' });
    } catch (error) {
        console.error('Error deleting blog:', error);
        return res.status(500).json({ error: 'Failed to delete blog' });
    }
});

// Get user's blogs (Protected)
router.get('/user/me', authenticateToken, async (req: AuthRequest, res: Response): Promise<any> => {
    try {
        if (!req.user || !req.user.userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        
        const blogs = await prisma.blog.findMany({
            where: { authorId: req.user.userId },
            orderBy: { createdAt: 'desc' }
        });
        
        return res.json({ blogs });
    } catch (error) {
        console.error('Error fetching user blogs:', error);
        return res.status(500).json({ error: 'Failed to fetch user blogs' });
    }
});

export default router;
