import { Router } from 'express';
import { 
    generateMockGraphTrace, 
    generateMockTreeTrace, 
    generateMockBubbleSortTrace, 
    generateMockSelectionSortTrace, 
    generateMockInsertionSortTrace, 
    generateMockBinarySearchTrace, 
    generateMockDFSTrace, 
    generateMockDijkstraTrace 
} from '../sandbox/mockSandbox';
import { runCodeLocal } from '../sandbox/localRunner';

const router = Router();

// Simple mock for linear search
const generateLinearSearchTrace = (arr: number[], target: number) => {
    const frames: any[] = [];
    let frameId = 1;
    frames.push({
        id: frameId++,
        variables: { target },
        message: `Searching for ${target}`,
        arrays: [{ id: 'arr1', values: arr }]
    });

    let found = false;
    for (let i = 0; i < arr.length; i++) {
        frames.push({
            id: frameId++,
            variables: { i, target },
            message: `Checking if ${arr[i]} == ${target}`,
            arrays: [{
                id: 'arr1',
                values: arr,
                highlights: [i],
                colors: { [i]: 'orange' }
            }],
            pointers: [{ id: 'p1', targetId: 'arr1', index: i, label: 'i' }]
        });

        if (arr[i] === target) {
            frames.push({
                id: frameId++,
                variables: { i, target },
                message: `Target found at index ${i}!`,
                arrays: [{
                    id: 'arr1',
                    values: arr,
                    highlights: [i],
                    colors: { [i]: 'green' }
                }],
                pointers: [{ id: 'p1', targetId: 'arr1', index: i, label: 'i' }]
            });
            found = true;
            break;
        }
    }

    if (!found) {
        frames.push({
            id: frameId++,
            variables: { target },
            message: "Target not found in array.",
            arrays: [{ id: 'arr1', values: arr }]
        });
    }

    return frames;
};


router.post('/', async (req, res) => {
    const { code, language, algorithm, customInput, customTarget, customWeights } = req.body;

    if (!code) {
        return res.status(400).json({ error: 'Code is required' });
    }

    try {
        let frames: any[] = [];
        let output = '';

        if (algorithm === 'custom') {
            // Natively compile and run custom code
            const result = await runCodeLocal(code, language, customInput);
            frames = result.frames;
            output = result.output || 'Execution complete. Trace generated.';
        } else {
            output = 'Standard implementation trace generated.';
            const lowerCode = code.toLowerCase();

            // 1. Bubble Sort Extraction
            if (lowerCode.includes('bubblesort')) {
                let inputStr = customInput || undefined;
                if (!inputStr) {
                    const len = Math.floor(Math.random() * 6) + 5; // 5 to 10 elements
                    const randArr = Array.from({length: len}, () => Math.floor(Math.random() * 50) + 1);
                    inputStr = randArr.join(', ');
                }
                frames = generateMockBubbleSortTrace(inputStr);
            } 
            
            // 2. Linear Search Extraction
            else if (lowerCode.includes('linearsearch')) {
                let arr = [5, 3, 8, 4, 2, 9, 1];
                let target = 4;
                
                if (customInput) {
                    arr = customInput.split(',').map((s: string) => parseInt(s.trim())).filter((n: number) => !isNaN(n));
                } else {
                    const len = Math.floor(Math.random() * 6) + 5; // 5 to 10 elements
                    arr = Array.from({length: len}, () => Math.floor(Math.random() * 50) + 1);
                }

                if (customTarget && !isNaN(parseInt(customTarget))) {
                    target = parseInt(customTarget);
                } else if (!customInput) {
                    target = arr[Math.floor(Math.random() * arr.length)];
                } else {
                    target = arr[0] !== undefined ? arr[0] : 4;
                }
                
                frames = generateLinearSearchTrace(arr, target);
            }

            // 3. Graph (BFS) Extraction
            else if (lowerCode.includes('bfs')) {
                let inputStr = customInput || undefined;
                frames = generateMockGraphTrace(inputStr, customTarget || undefined);
            }

            // 4. Knapsack DP Extraction
            else if (lowerCode.includes('knapsack')) {
                let wt = [1, 2, 3];
                let val = [6, 10, 12];
                let capacity = 3;
                
                if (customInput || customWeights || customTarget) {
                    if (customInput) {
                        val = customInput.split(',').map((s: string) => parseInt(s.trim())).filter((n: number) => !isNaN(n));
                    }
                    if (customWeights) {
                        wt = customWeights.split(',').map((s: string) => parseInt(s.trim())).filter((n: number) => !isNaN(n));
                    } else {
                        wt = val.map(() => Math.floor(Math.random() * 5) + 1);
                    }
                    if (customTarget && !isNaN(parseInt(customTarget))) {
                        capacity = parseInt(customTarget);
                    } else {
                        capacity = Math.floor(Math.random() * 10) + 5;
                    }
                    
                    // Balance lengths
                    const minLen = Math.min(val.length, wt.length);
                    val = val.slice(0, minLen);
                    wt = wt.slice(0, minLen);

                } else {
                    // Random completely
                    const len = Math.floor(Math.random() * 3) + 3;
                    wt = Array.from({length: len}, () => Math.floor(Math.random() * 5) + 1);
                    val = Array.from({length: len}, () => Math.floor(Math.random() * 20) + 5);
                    capacity = Math.floor(Math.random() * 15) + 5;
                }
                
                frames = [];
                let frameId = 1;
                let n = val.length;
                const dp = Array(n + 1).fill(0).map(() => Array(capacity + 1).fill(0));
                
                const makeTable = () => dp.map(row => row.map(cell => cell.toString()));
                
                frames.push({
                    id: frameId++,
                    variables: { i: 0, w: 0, val: 0 },
                    message: "Initialized DP Table",
                    dpTable: {
                        id: 'dp1',
                        table: makeTable(),
                        rowLabels: ["0", ...val.map((_, i) => `Item ${i+1}`)],
                        colLabels: Array.from({length: capacity + 1}, (_, i) => i.toString())
                    }
                });

                for (let i = 0; i <= n; i++) {
                    for (let w = 0; w <= capacity; w++) {
                        if (i === 0 || w === 0) {
                            dp[i][w] = 0;
                        } else if (wt[i - 1] <= w) {
                            dp[i][w] = Math.max(val[i - 1] + dp[i - 1][w - wt[i - 1]], dp[i - 1][w]);
                            frames.push({
                                id: frameId++,
                                variables: { i, w },
                                message: `Taking max of including or excluding item ${i}`,
                                dpTable: {
                                    id: 'dp1',
                                    table: makeTable(),
                                    rowLabels: ["0", ...val.map((_, idx) => `Item ${idx+1}`)],
                                    colLabels: Array.from({length: capacity + 1}, (_, idx) => idx.toString()),
                                    highlights: [{row: i, col: w}]
                                }
                            });
                        } else {
                            dp[i][w] = dp[i - 1][w];
                            frames.push({
                                id: frameId++,
                                variables: { i, w },
                                message: `Item ${i} exceeds weight. Inheriting from above.`,
                                dpTable: {
                                    id: 'dp1',
                                    table: makeTable(),
                                    rowLabels: ["0", ...val.map((_, idx) => `Item ${idx+1}`)],
                                    colLabels: Array.from({length: capacity + 1}, (_, idx) => idx.toString()),
                                    highlights: [{row: i, col: w}]
                                }
                            });
                        }
                    }
                }
            }

            // 5. BST Extraction
            else if (lowerCode.includes('bst') || lowerCode.includes('insert')) {
                let inputStr = customInput || undefined;
                if (!inputStr) {
                    const len = Math.floor(Math.random() * 5) + 4;
                    const randArr = Array.from({length: len}, () => Math.floor(Math.random() * 30) + 1);
                    inputStr = randArr.join(', ');
                }
                frames = generateMockTreeTrace(inputStr);
            }

            // 6. Selection Sort
            else if (lowerCode.includes('selectionsort')) {
                let inputStr = customInput || undefined;
                frames = generateMockSelectionSortTrace(inputStr);
            }

            // 7. Insertion Sort
            else if (lowerCode.includes('insertionsort')) {
                let inputStr = customInput || undefined;
                frames = generateMockInsertionSortTrace(inputStr);
            }

            // 8. Binary Search
            else if (lowerCode.includes('binarysearch')) {
                let arr = [2, 3, 4, 10, 40];
                let target = 10;
                if (customInput) {
                    arr = customInput.split(',').map((s: string) => parseInt(s.trim())).filter((n: number) => !isNaN(n));
                } else {
                    const len = Math.floor(Math.random() * 6) + 5;
                    arr = Array.from({length: len}, () => Math.floor(Math.random() * 50) + 1);
                }
                if (customTarget && !isNaN(parseInt(customTarget))) {
                    target = parseInt(customTarget);
                } else if (!customInput) {
                    target = arr[Math.floor(Math.random() * arr.length)];
                }
                frames = generateMockBinarySearchTrace(arr, target);
            }

            // 9. DFS
            else if (lowerCode.includes('dfs')) {
                let inputStr = customInput || undefined;
                frames = generateMockDFSTrace(inputStr, customTarget || undefined);
            }

            // 10. Dijkstra
            else if (lowerCode.includes('dijkstra')) {
                let inputStr = customInput || undefined;
                frames = generateMockDijkstraTrace(inputStr, customTarget || undefined);
            }
        }

        res.json({ success: true, frames, output });
    } catch (error: any) {
        console.error('Execution Error:', error);
        res.status(500).json({ error: error.message || 'Execution failed.' });
    }
});

export default router;
