import { ExecutionFrame, GraphState, DPState, TreeState } from '../../../shared/types';

export const runCodeMock = async (code: string, language: string, input?: string): Promise<ExecutionFrame[]> => {
    // We will parse the code to see if the user wants a specific mock trace
    const lowerCode = code.toLowerCase();

    if (lowerCode.includes('graph') || lowerCode.includes('bfs') || lowerCode.includes('dfs')) {
        return generateMockGraphTrace(input);
    } else if (lowerCode.includes('dp') || lowerCode.includes('knapsack')) {
        return generateMockDPTrace();
    } else if (lowerCode.includes('tree') || lowerCode.includes('bst')) {
        return generateMockTreeTrace();
    } else {
        // Default to bubble sort
        return generateMockBubbleSortTrace(input);
    }
};

export const generateMockBubbleSortTrace = (input?: string): ExecutionFrame[] => {
    let arr: number[] = [];
    if (input) {
        const parsed = input.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
        if (parsed.length > 0) {
            arr = parsed;
        }
    }
    
    if (arr.length === 0) {
        // Generate a random array if no custom input was provided
        const len = Math.floor(Math.random() * 6) + 5; // 5 to 10 elements
        for (let i = 0; i < len; i++) {
            arr.push(Math.floor(Math.random() * 50) + 1);
        }
    }

    const n = arr.length;
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    frames.push({
        id: frameId++,
        variables: { i: 0, j: 0 },
        arrays: [{ id: 'arr1', values: [...arr] }],
        message: 'Starting Bubble Sort'
    });

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            frames.push({
                id: frameId++,
                variables: { i, j },
                arrays: [{ 
                    id: 'arr1', 
                    values: [...arr],
                    highlights: [j, j + 1],
                    colors: { [j]: 'orange', [j + 1]: 'orange' }
                }],
                pointers: [
                    { id: 'p1', targetId: 'arr1', index: j, label: 'j' },
                    { id: 'p2', targetId: 'arr1', index: j + 1, label: 'j+1' }
                ],
                message: `Comparing ${arr[j]} and ${arr[j+1]}`
            });

            if (arr[j] > arr[j + 1]) {
                const temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                frames.push({
                    id: frameId++,
                    variables: { i, j },
                    arrays: [{ 
                        id: 'arr1', 
                        values: [...arr],
                        highlights: [j, j + 1],
                        colors: { [j]: 'green', [j + 1]: 'green' }
                    }],
                    pointers: [
                        { id: 'p1', targetId: 'arr1', index: j, label: 'j' },
                        { id: 'p2', targetId: 'arr1', index: j + 1, label: 'j+1' }
                    ],
                    message: `Swapped! ${arr[j+1]} > ${arr[j]}`
                });
            }
        }
    }

    frames.push({
        id: frameId++,
        variables: { i: n - 1, j: 0 },
        arrays: [{ id: 'arr1', values: [...arr] }],
        message: 'Bubble Sort Complete!'
    });

    return frames;
};

export const generateMockSelectionSortTrace = (input?: string): ExecutionFrame[] => {
    let arr: number[] = [];
    if (input) {
        const parsed = input.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
        if (parsed.length > 0) arr = parsed;
    }
    if (arr.length === 0) {
        const len = Math.floor(Math.random() * 6) + 5;
        for (let i = 0; i < len; i++) arr.push(Math.floor(Math.random() * 50) + 1);
    }

    const n = arr.length;
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    frames.push({
        id: frameId++,
        variables: { i: 0, minIdx: 0, j: 0 },
        arrays: [{ id: 'arr1', values: [...arr] }],
        message: 'Starting Selection Sort'
    });

    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        frames.push({
            id: frameId++,
            variables: { i, minIdx },
            arrays: [{ id: 'arr1', values: [...arr], highlights: [i], colors: { [i]: 'blue' } }],
            pointers: [{ id: 'pi', targetId: 'arr1', index: i, label: 'i' }, { id: 'pmin', targetId: 'arr1', index: minIdx, label: 'minIdx' }],
            message: `Assume element at index ${i} is minimum`
        });

        for (let j = i + 1; j < n; j++) {
            frames.push({
                id: frameId++,
                variables: { i, minIdx, j },
                arrays: [{ id: 'arr1', values: [...arr], highlights: [j, minIdx], colors: { [j]: 'orange', [minIdx]: 'blue' } }],
                pointers: [{ id: 'pmin', targetId: 'arr1', index: minIdx, label: 'minIdx' }, { id: 'pj', targetId: 'arr1', index: j, label: 'j' }],
                message: `Comparing current min (${arr[minIdx]}) with arr[j] (${arr[j]})`
            });

            if (arr[j] < arr[minIdx]) {
                minIdx = j;
                frames.push({
                    id: frameId++,
                    variables: { i, minIdx, j },
                    arrays: [{ id: 'arr1', values: [...arr], highlights: [minIdx], colors: { [minIdx]: 'blue' } }],
                    pointers: [{ id: 'pmin', targetId: 'arr1', index: minIdx, label: 'minIdx' }],
                    message: `Found new minimum: ${arr[minIdx]} at index ${minIdx}`
                });
            }
        }
        
        if (minIdx !== i) {
            const temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
            
            frames.push({
                id: frameId++,
                variables: { i, minIdx },
                arrays: [{ id: 'arr1', values: [...arr], highlights: [i, minIdx], colors: { [i]: 'green', [minIdx]: 'green' } }],
                message: `Swapped minimum (${arr[i]}) with element at i (${arr[minIdx]})`
            });
        }
    }

    frames.push({
        id: frameId++,
        variables: {},
        arrays: [{ id: 'arr1', values: [...arr] }],
        message: 'Selection Sort Complete!'
    });

    return frames;
};

export const generateMockInsertionSortTrace = (input?: string): ExecutionFrame[] => {
    let arr: number[] = [];
    if (input) {
        const parsed = input.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
        if (parsed.length > 0) arr = parsed;
    }
    if (arr.length === 0) {
        const len = Math.floor(Math.random() * 6) + 5;
        for (let i = 0; i < len; i++) arr.push(Math.floor(Math.random() * 50) + 1);
    }

    const n = arr.length;
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    frames.push({
        id: frameId++,
        variables: { i: 1 },
        arrays: [{ id: 'arr1', values: [...arr] }],
        message: 'Starting Insertion Sort'
    });

    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        
        frames.push({
            id: frameId++,
            variables: { i, key, j },
            arrays: [{ id: 'arr1', values: [...arr], highlights: [i], colors: { [i]: 'blue' } }],
            pointers: [{ id: 'pi', targetId: 'arr1', index: i, label: 'i (key)' }],
            message: `Key selected: ${key}`
        });

        while (j >= 0 && arr[j] > key) {
            frames.push({
                id: frameId++,
                variables: { i, key, j },
                arrays: [{ id: 'arr1', values: [...arr], highlights: [j, j+1], colors: { [j]: 'orange', [j+1]: 'blue' } }],
                pointers: [{ id: 'pj', targetId: 'arr1', index: j, label: 'j' }],
                message: `arr[j] (${arr[j]}) is > key (${key}), shifting it right`
            });
            
            arr[j + 1] = arr[j];
            
            frames.push({
                id: frameId++,
                variables: { i, key, j },
                arrays: [{ id: 'arr1', values: [...arr], highlights: [j+1], colors: { [j+1]: 'green' } }],
                message: `Shifted ${arr[j]} to index ${j+1}`
            });
            
            j = j - 1;
        }
        
        arr[j + 1] = key;
        frames.push({
            id: frameId++,
            variables: { i, key, j },
            arrays: [{ id: 'arr1', values: [...arr], highlights: [j+1], colors: { [j+1]: 'blue' } }],
            message: `Inserted key ${key} at index ${j+1}`
        });
    }

    frames.push({
        id: frameId++,
        variables: {},
        arrays: [{ id: 'arr1', values: [...arr] }],
        message: 'Insertion Sort Complete!'
    });

    return frames;
};

export const generateMockGraphTrace = (input?: string, startNode?: string): ExecutionFrame[] => {
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    let edgesStr = '';
    if (input && input.trim()) {
        edgesStr = input;
    } else {
        const randomGraphs = [
            'A-B, A-C, B-D, C-D, D-E, E-F',
            '1-2, 1-3, 2-4, 2-5, 3-6, 3-7',
            'X-Y, Y-Z, Z-W, W-X, X-Z',
            'Root-L, Root-R, L-LL, L-LR, R-RL',
            'S-A, S-B, A-C, B-C, C-D, D-E'
        ];
        edgesStr = randomGraphs[Math.floor(Math.random() * randomGraphs.length)];
    }

    let rawEdges = edgesStr.split(',').map(s => s.trim());
    let edges: import('../../../shared/types').GraphEdge[] = [];
    let nodesMap = new Map<string, import('../../../shared/types').GraphNode>();
    
    let rootNodeId: string | null = null;
    
    const parseEdges = (edgesArray: string[]) => {
        edges = [];
        nodesMap.clear();
        rootNodeId = null;
        for (const re of edgesArray) {
            if (re.includes('-')) {
                const [u, v] = re.split('-').map(s => s.trim());
                if (!u || !v) continue;
                if (!rootNodeId) rootNodeId = u;
                if (!nodesMap.has(u)) nodesMap.set(u, { id: u, label: u, color: '#3b82f6' });
                if (!nodesMap.has(v)) nodesMap.set(v, { id: v, label: v, color: '#3b82f6' });
                edges.push({ source: u, target: v });
            }
        }
    };
    
    parseEdges(rawEdges);
    
    if (edges.length === 0) {
        edgesStr = 'A-B, A-C, B-D, C-D, D-E, E-F';
        rawEdges = edgesStr.split(',').map(s => s.trim());
        parseEdges(rawEdges);
    }
    
    if (startNode && startNode.trim() !== '') {
        rootNodeId = startNode.trim();
    } else if (!rootNodeId) {
        rootNodeId = 'A'; // fallback
    }
    
    if (!nodesMap.has(rootNodeId)) nodesMap.set(rootNodeId, { id: rootNodeId, label: rootNodeId, color: '#3b82f6' });
    
    const baseGraph: GraphState = {
        nodes: Array.from(nodesMap.values()),
        edges,
        directed: false
    };

    frames.push({
        id: frameId++,
        variables: { queue: [rootNodeId] },
        graph: JSON.parse(JSON.stringify(baseGraph)),
        message: `Starting BFS from node ${rootNodeId}`
    });

    const q = [rootNodeId];
    const vis = new Set<string>();
    vis.add(rootNodeId);
    
    const adj = new Map<string, string[]>();
    for (const e of edges) {
        if (!adj.has(e.source)) adj.set(e.source, []);
        if (!adj.has(e.target)) adj.set(e.target, []);
        adj.get(e.source)!.push(e.target);
        adj.get(e.target)!.push(e.source);
    }
    
    while (q.length > 0) {
        const curr = q.shift()!;
        
        const g = JSON.parse(JSON.stringify(baseGraph)) as GraphState;
        for (const n of g.nodes) {
            if (n.id === curr) n.color = '#f59e0b'; // visiting
            else if (vis.has(n.id)) n.color = '#10b981'; // visited
        }
        
        frames.push({
            id: frameId++,
            variables: { current: curr, queue: [...q] },
            graph: g,
            message: `Visiting ${curr}, Queue: [${q.join(', ')}]`
        });
        
        const neighbors = adj.get(curr) || [];
        for (const n of neighbors) {
            if (!vis.has(n)) {
                vis.add(n);
                q.push(n);
            }
        }
        
        const g2 = JSON.parse(JSON.stringify(baseGraph)) as GraphState;
        for (const n of g2.nodes) {
            if (n.id === curr) n.color = '#f59e0b';
            else if (vis.has(n.id)) n.color = '#10b981';
        }
        
        frames.push({
            id: frameId++,
            variables: { current: curr, queue: [...q] },
            graph: g2,
            message: `Added neighbors of ${curr} to queue`
        });
    }

    const finalG = JSON.parse(JSON.stringify(baseGraph)) as GraphState;
    for (const n of finalG.nodes) {
        if (vis.has(n.id)) n.color = '#10b981';
    }
    
    frames.push({
        id: frameId++,
        variables: { queue: [] },
        graph: finalG,
        message: 'BFS Complete!'
    });

    return frames;
};

export const generateMockDPTrace = (): ExecutionFrame[] => {
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    const baseDP: DPState = {
        id: 'dp1',
        table: [
            ['0', '0', '0', '0'],
            ['0', '0', '0', '0'],
            ['0', '0', '0', '0']
        ],
        rowLabels: ['Item 1', 'Item 2', 'Item 3'],
        colLabels: ['W=0', 'W=1', 'W=2', 'W=3'],
        highlights: []
    };

    frames.push({
        id: frameId++,
        dpTable: JSON.parse(JSON.stringify(baseDP)),
        message: 'Initializing DP Table for Knapsack (0s)'
    });

    const fills = [
        { r: 0, c: 1, val: '5' }, { r: 0, c: 2, val: '5' }, { r: 0, c: 3, val: '5' },
        { r: 1, c: 1, val: '5' }, { r: 1, c: 2, val: '8' }, { r: 1, c: 3, val: '13' }
    ];

    const currentTable = JSON.parse(JSON.stringify(baseDP.table));

    for (const fill of fills) {
        currentTable[fill.r][fill.c] = fill.val;
        frames.push({
            id: frameId++,
            variables: { r: fill.r, c: fill.c, max_val: fill.val },
            dpTable: {
                ...baseDP,
                table: JSON.parse(JSON.stringify(currentTable)),
                highlights: [{ row: fill.r, col: fill.c }]
            },
            message: `Computing DP[${fill.r}][${fill.c}] = ${fill.val}`
        });
    }

    return frames;
};

export const generateMockTreeTrace = (input?: string): ExecutionFrame[] => {
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    let valsToInsert = [10, 5, 15, 2, 7];
    if (input) {
        const parsed = input.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
        if (parsed.length > 0) {
            valsToInsert = parsed;
        }
    }

    const nodes: { id: string, label: string, color?: string }[] = [];
    const edges: { source: string, target: string }[] = [];
    let rootId: string | null = null;
    
    // Keep track of values to avoid duplicates breaking the logic
    const insertedVals = new Set<number>();

    for (let i = 0; i < valsToInsert.length; i++) {
        const val = valsToInsert[i];
        
        // Skip duplicate values to prevent infinite loops in mock tree
        if (insertedVals.has(val)) continue;
        insertedVals.add(val);

        const strVal = val.toString();

        if (rootId === null) {
            rootId = strVal;
            nodes.push({ id: strVal, label: strVal, color: '#10b981' });
            frames.push({
                id: frameId++,
                tree: { nodes: JSON.parse(JSON.stringify(nodes)), edges: JSON.parse(JSON.stringify(edges)), rootId },
                message: `Inserted root ${val}`,
                variables: { inserting: val }
            });
            // Reset color
            nodes.find(n => n.id === strVal)!.color = undefined;
        } else {
            let curr = rootId;
            while (true) {
                const currVal = parseInt(curr);
                
                // Visualization: comparing
                nodes.find(n => n.id === curr)!.color = '#f59e0b';
                frames.push({
                    id: frameId++,
                    tree: { nodes: JSON.parse(JSON.stringify(nodes)), edges: JSON.parse(JSON.stringify(edges)), rootId },
                    message: `Comparing ${val} with ${curr}`,
                    variables: { inserting: val, current: currVal }
                });
                nodes.find(n => n.id === curr)!.color = undefined;

                if (val < currVal) {
                    const leftEdge = edges.find(e => e.source === curr && parseInt(e.target) < currVal);
                    if (leftEdge) {
                        curr = leftEdge.target;
                    } else {
                        nodes.push({ id: strVal, label: strVal, color: '#10b981' });
                        edges.push({ source: curr, target: strVal });
                        frames.push({
                            id: frameId++,
                            tree: { nodes: JSON.parse(JSON.stringify(nodes)), edges: JSON.parse(JSON.stringify(edges)), rootId },
                            message: `Inserted ${val} to the left of ${curr}`,
                            variables: { inserting: val }
                        });
                        nodes.find(n => n.id === strVal)!.color = undefined;
                        break;
                    }
                } else {
                    const rightEdge = edges.find(e => e.source === curr && parseInt(e.target) > currVal);
                    if (rightEdge) {
                        curr = rightEdge.target;
                    } else {
                        nodes.push({ id: strVal, label: strVal, color: '#10b981' });
                        edges.push({ source: curr, target: strVal });
                        frames.push({
                            id: frameId++,
                            tree: { nodes: JSON.parse(JSON.stringify(nodes)), edges: JSON.parse(JSON.stringify(edges)), rootId },
                            message: `Inserted ${val} to the right of ${curr}`,
                            variables: { inserting: val }
                        });
                        nodes.find(n => n.id === strVal)!.color = undefined;
                        break;
                    }
                }
            }
        }
    }

    frames.push({
        id: frameId++,
        tree: { nodes: JSON.parse(JSON.stringify(nodes)), edges: JSON.parse(JSON.stringify(edges)), rootId: rootId! },
        message: 'BST Construction Complete!',
        variables: {}
    });

    return frames;
};

export const generateMockBinarySearchTrace = (arr: number[], target: number): ExecutionFrame[] => {
    // Binary search requires a sorted array
    const sortedArr = [...arr].sort((a, b) => a - b);
    const n = sortedArr.length;
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    frames.push({
        id: frameId++,
        variables: { target, left: 0, right: n - 1 },
        arrays: [{ id: 'arr1', values: [...sortedArr] }],
        message: `Starting Binary Search for ${target}`
    });

    let left = 0;
    let right = n - 1;

    while (left <= right) {
        let mid = Math.floor(left + (right - left) / 2);

        frames.push({
            id: frameId++,
            variables: { target, left, right, mid },
            arrays: [{ 
                id: 'arr1', 
                values: [...sortedArr],
                highlights: [left, right, mid],
                colors: { [left]: 'blue', [right]: 'blue', [mid]: 'orange' }
            }],
            pointers: [
                { id: 'pl', targetId: 'arr1', index: left, label: 'L' },
                { id: 'pr', targetId: 'arr1', index: right, label: 'R' },
                { id: 'pm', targetId: 'arr1', index: mid, label: 'mid' }
            ],
            message: `Checking mid = ${mid} (value: ${sortedArr[mid]})`
        });

        if (sortedArr[mid] === target) {
            frames.push({
                id: frameId++,
                variables: { target, left, right, mid },
                arrays: [{ id: 'arr1', values: [...sortedArr], highlights: [mid], colors: { [mid]: 'green' } }],
                pointers: [{ id: 'pm', targetId: 'arr1', index: mid, label: 'FOUND' }],
                message: `Found target ${target} at index ${mid}!`
            });
            return frames;
        }

        if (sortedArr[mid] < target) {
            frames.push({
                id: frameId++,
                variables: { target, left, right, mid },
                arrays: [{ id: 'arr1', values: [...sortedArr] }],
                message: `${sortedArr[mid]} < ${target}, discarding left half (L = mid + 1)`
            });
            left = mid + 1;
        } else {
            frames.push({
                id: frameId++,
                variables: { target, left, right, mid },
                arrays: [{ id: 'arr1', values: [...sortedArr] }],
                message: `${sortedArr[mid]} > ${target}, discarding right half (R = mid - 1)`
            });
            right = mid - 1;
        }
    }

    frames.push({
        id: frameId++,
        variables: { target, left, right },
        arrays: [{ id: 'arr1', values: [...sortedArr] }],
        message: `Target ${target} not found in array.`
    });

    return frames;
};

export const generateMockDFSTrace = (input?: string, startNode?: string): ExecutionFrame[] => {
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    let edgesStr = input && input.trim() ? input : 'A-B, A-C, B-D, C-D, D-E, E-F';
    let rawEdges = edgesStr.split(',').map(s => s.trim());
    let edges: import('../../../shared/types').GraphEdge[] = [];
    let nodesMap = new Map<string, import('../../../shared/types').GraphNode>();
    
    let rootNodeId: string | null = null;
    
    const parseEdges = (edgesArray: string[]) => {
        edges = [];
        nodesMap.clear();
        rootNodeId = null;
        for (const re of edgesArray) {
            if (re.includes('-')) {
                const [u, v] = re.split('-').map(s => s.trim());
                if (!u || !v) continue;
                if (!rootNodeId) rootNodeId = u;
                if (!nodesMap.has(u)) nodesMap.set(u, { id: u, label: u, color: '#3b82f6' });
                if (!nodesMap.has(v)) nodesMap.set(v, { id: v, label: v, color: '#3b82f6' });
                edges.push({ source: u, target: v });
            }
        }
    };
    
    parseEdges(rawEdges);
    
    if (edges.length === 0) {
        // Fallback to default
        edgesStr = 'A-B, A-C, B-D, C-D, D-E, E-F';
        rawEdges = edgesStr.split(',').map(s => s.trim());
        parseEdges(rawEdges);
    }
    
    if (startNode && startNode.trim() !== '') rootNodeId = startNode.trim();
    else if (!rootNodeId) rootNodeId = 'A';
    
    if (!nodesMap.has(rootNodeId)) nodesMap.set(rootNodeId, { id: rootNodeId, label: rootNodeId, color: '#3b82f6' });
    
    const baseGraph: import('../../../shared/types').GraphState = {
        nodes: Array.from(nodesMap.values()), edges, directed: false
    };

    const vis = new Set<string>();
    const adj = new Map<string, string[]>();
    for (const e of edges) {
        if (!adj.has(e.source)) adj.set(e.source, []);
        if (!adj.has(e.target)) adj.set(e.target, []);
        adj.get(e.source)!.push(e.target);
        adj.get(e.target)!.push(e.source);
    }

    frames.push({
        id: frameId++,
        variables: {},
        graph: JSON.parse(JSON.stringify(baseGraph)),
        message: `Starting DFS from node ${rootNodeId}`
    });

    const dfsHelper = (curr: string) => {
        vis.add(curr);
        
        const g = JSON.parse(JSON.stringify(baseGraph)) as import('../../../shared/types').GraphState;
        for (const n of g.nodes) {
            if (n.id === curr) n.color = '#f59e0b';
            else if (vis.has(n.id)) n.color = '#10b981';
        }
        
        frames.push({
            id: frameId++,
            variables: { current: curr },
            graph: g,
            message: `Visiting ${curr}`
        });

        const neighbors = adj.get(curr) || [];
        for (const n of neighbors) {
            if (!vis.has(n)) {
                frames.push({
                    id: frameId++,
                    variables: { current: curr, next: n },
                    graph: g,
                    message: `Traversing from ${curr} to ${n}`
                });
                dfsHelper(n);
                
                const gback = JSON.parse(JSON.stringify(baseGraph)) as import('../../../shared/types').GraphState;
                for (const nn of gback.nodes) if (vis.has(nn.id)) nn.color = '#10b981';
                gback.nodes.find(n => n.id === curr)!.color = '#f59e0b'; // backtrack
                
                frames.push({
                    id: frameId++,
                    variables: { current: curr },
                    graph: gback,
                    message: `Backtracking to ${curr}`
                });
            }
        }
    };

    dfsHelper(rootNodeId);

    const finalG = JSON.parse(JSON.stringify(baseGraph)) as import('../../../shared/types').GraphState;
    for (const n of finalG.nodes) {
        if (vis.has(n.id)) n.color = '#10b981';
    }
    
    frames.push({
        id: frameId++,
        variables: {},
        graph: finalG,
        message: 'DFS Complete!'
    });

    return frames;
};

export const generateMockDijkstraTrace = (input?: string, startNode?: string): ExecutionFrame[] => {
    // Extremely simplified Dijkstra trace
    const frames: ExecutionFrame[] = [];
    let frameId = 1;

    let edgesStr = input && input.trim() ? input : 'A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-Z:6, E-Z:3';
    let rawEdges = edgesStr.split(',').map(s => s.trim());
    let edges: import('../../../shared/types').GraphEdge[] = [];
    let nodesMap = new Map<string, import('../../../shared/types').GraphNode>();
    
    let rootNodeId: string | null = null;
    
    const parseEdges = (edgesArray: string[]) => {
        edges = [];
        nodesMap.clear();
        rootNodeId = null;
        for (const re of edgesArray) {
            if (re.includes('-') && re.includes(':')) {
                const [uv, wStr] = re.split(':');
                const [u, v] = uv.split('-').map(s => s.trim());
                const w = parseInt(wStr.trim());
                if (!u || !v || isNaN(w)) continue;
                
                if (!rootNodeId) rootNodeId = u;
                if (!nodesMap.has(u)) nodesMap.set(u, { id: u, label: u, color: '#3b82f6' });
                if (!nodesMap.has(v)) nodesMap.set(v, { id: v, label: v, color: '#3b82f6' });
                
                edges.push({ source: u, target: v, weight: w });
            }
        }
    };
    
    parseEdges(rawEdges);
    
    if (edges.length === 0) {
        // Fallback to default if parsing failed
        edgesStr = 'A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-Z:6, E-Z:3';
        rawEdges = edgesStr.split(',').map(s => s.trim());
        parseEdges(rawEdges);
    }
    
    if (startNode && startNode.trim() !== '') rootNodeId = startNode.trim();
    else if (!rootNodeId) rootNodeId = 'A';
    if (!nodesMap.has(rootNodeId)) nodesMap.set(rootNodeId, { id: rootNodeId, label: rootNodeId, color: '#3b82f6' });
    
    const baseGraph: import('../../../shared/types').GraphState = {
        nodes: Array.from(nodesMap.values()), edges, directed: false
    };

    const dist = new Map<string, number>();
    for (const node of nodesMap.keys()) dist.set(node, 1e9);
    dist.set(rootNodeId, 0);

    frames.push({
        id: frameId++,
        variables: { current: rootNodeId },
        graph: JSON.parse(JSON.stringify(baseGraph)),
        message: `Starting Dijkstra from node ${rootNodeId}`
    });
    
    // Simulate simply without a full PQ for mock purposes
    const vis = new Set<string>();
    const adj = new Map<string, {node: string, weight: number}[]>();
    for (const e of edges) {
        if (!adj.has(e.source)) adj.set(e.source, []);
        if (!adj.has(e.target)) adj.set(e.target, []);
        adj.get(e.source)!.push({node: e.target, weight: e.weight || 1});
        adj.get(e.target)!.push({node: e.source, weight: e.weight || 1});
    }

    while (vis.size < nodesMap.size) {
        let u = '';
        let minDist = 1e9;
        for (const [node, d] of dist.entries()) {
            if (!vis.has(node) && d < minDist) {
                minDist = d;
                u = node;
            }
        }
        if (u === '') break; // Unreachable nodes
        
        vis.add(u);
        const g = JSON.parse(JSON.stringify(baseGraph)) as import('../../../shared/types').GraphState;
        for (const n of g.nodes) {
            n.label = `${n.id}(${dist.get(n.id) === 1e9 ? '∞' : dist.get(n.id)})`;
            if (n.id === u) n.color = '#f59e0b';
            else if (vis.has(n.id)) n.color = '#10b981';
        }
        
        frames.push({
            id: frameId++,
            variables: { current: u, dist: minDist },
            graph: g,
            message: `Settled node ${u} with distance ${minDist}`
        });

        for (const edge of (adj.get(u) || [])) {
            const v = edge.node;
            const w = edge.weight;
            if (!vis.has(v) && dist.get(u)! + w < dist.get(v)!) {
                dist.set(v, dist.get(u)! + w);
                
                const gRelax = JSON.parse(JSON.stringify(g)) as import('../../../shared/types').GraphState;
                gRelax.nodes.find(n => n.id === v)!.color = '#3b82f6';
                gRelax.nodes.find(n => n.id === v)!.label = `${v}(${dist.get(v)})`;
                
                frames.push({
                    id: frameId++,
                    variables: { current: u, neighbor: v },
                    graph: gRelax,
                    message: `Relaxed edge ${u}-${v}. New dist(${v}) = ${dist.get(v)}`
                });
            }
        }
    }

    const finalG = JSON.parse(JSON.stringify(baseGraph)) as import('../../../shared/types').GraphState;
    for (const n of finalG.nodes) {
        n.label = `${n.id}(${dist.get(n.id) === 1e9 ? '∞' : dist.get(n.id)})`;
        n.color = '#10b981';
    }

    frames.push({
        id: frameId++,
        variables: {},
        graph: finalG,
        message: 'Dijkstra Complete!'
    });

    return frames;
};
