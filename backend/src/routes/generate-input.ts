import { Router } from 'express';
import { generateRandomArray, generateSortedArray, generateReverseSortedArray, generateGraph, generateDPGrid } from '../generators/inputGenerators';

const router = Router();

router.post('/', (req, res) => {
    const { type, params } = req.body;
    
    try {
        let input;
        switch (type) {
            case 'array-random':
                input = generateRandomArray(params?.size || 10);
                break;
            case 'array-sorted':
                input = generateSortedArray(params?.size || 10);
                break;
            case 'array-reverse':
                input = generateReverseSortedArray(params?.size || 10);
                break;
            case 'graph-sparse':
                input = generateGraph(params?.nodes || 5, 0.2);
                break;
            case 'graph-dense':
                input = generateGraph(params?.nodes || 5, 0.8);
                break;
            case 'dp-grid':
                input = generateDPGrid(params?.rows || 5, params?.cols || 5);
                break;
            default:
                return res.status(400).json({ error: 'Unknown generator type' });
        }
        res.json({ success: true, input });
    } catch (error: any) {
        res.status(500).json({ error: error.message, success: false });
    }
});

export default router;
