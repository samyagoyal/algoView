// Utility functions to generate input for the profiler and algorithms

export const generateRandomArray = (size: number, min = 0, max = 1000): number[] => {
    return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min);
};

export const generateSortedArray = (size: number): number[] => {
    return Array.from({ length: size }, (_, i) => i + 1);
};

export const generateReverseSortedArray = (size: number): number[] => {
    return Array.from({ length: size }, (_, i) => size - i);
};

export const generateGraph = (nodesCount: number, edgeProbability: number) => {
    const nodes = Array.from({ length: nodesCount }, (_, i) => ({ id: `n${i}`, label: `${i}` }));
    const edges = [];
    
    for (let i = 0; i < nodesCount; i++) {
        for (let j = i + 1; j < nodesCount; j++) {
            if (Math.random() < edgeProbability) {
                edges.push({ source: `n${i}`, target: `n${j}` });
            }
        }
    }
    
    return { nodes, edges };
};

export const generateDPGrid = (rows: number, cols: number, maxVal = 100) => {
    return Array.from({ length: rows }, () => 
        Array.from({ length: cols }, () => Math.floor(Math.random() * maxVal))
    );
};
