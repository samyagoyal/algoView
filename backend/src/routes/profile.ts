import { Router } from 'express';
import { runCodeInDocker } from '../sandbox/dockerRunner';
import { ComplexityMetrics } from '../../../shared/types';

const router = Router();

// This is a naive profiler that runs the code with different input sizes
router.post('/', async (req, res) => {
    const { code, language, generatorCode } = req.body;
    
    if (!code || !language) {
        return res.status(400).json({ error: 'Code and language are required' });
    }

    try {
        // In a real profiler, we'd run the code multiple times with inputs generated
        // by the `generatorCode` for N = 10, 100, 1000, etc.
        // For demonstration, we'll return mock complexity metrics
        
        const metrics: ComplexityMetrics[] = [
            { inputSize: 10, executionTime: 2, memoryUsage: 1.5 },
            { inputSize: 100, executionTime: 18, memoryUsage: 2.1 },
            { inputSize: 1000, executionTime: 210, memoryUsage: 8.5 },
            { inputSize: 10000, executionTime: 2300, memoryUsage: 35.0 }, // Approaching O(N^2) or O(N log N)
        ];

        // We can analyze the metrics array to guess complexity
        let estimatedComplexity = "O(N log N)";
        
        res.json({
            success: true,
            metrics,
            estimatedComplexity,
            warning: "Input size 10000 is approaching the 2s TLE limit."
        });
    } catch (error: any) {
        res.status(500).json({ error: error.message, success: false });
    }
});

export default router;
