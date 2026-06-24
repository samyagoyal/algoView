export interface ArrayState {
    id: string;
    values: number[] | string[];
    highlights?: number[]; // indices to highlight
    colors?: Record<number, string>; // custom colors per index
}

export interface PointerState {
    id: string;
    targetId: string; // which array/graph it points to
    index?: number;
    nodeId?: string;
    label: string;
    color?: string;
}

export interface GraphNode {
    id: string;
    label: string;
    color?: string;
    value?: number;
}

export interface GraphEdge {
    source: string;
    target: string;
    weight?: number;
    color?: string;
    directed?: boolean;
}

export interface GraphState {
    nodes: GraphNode[];
    edges: GraphEdge[];
    directed: boolean;
}

export interface TreeState {
    nodes: GraphNode[];
    edges: GraphEdge[];
    rootId: string;
}

export interface DPState {
    id: string;
    table: (number | string)[][];
    rowLabels?: string[];
    colLabels?: string[];
    highlights?: { row: number; col: number }[];
    colors?: Record<string, string>; // 'row,col' -> color
}

export interface ExecutionFrame {
    id: number;
    variables?: Record<string, any>;
    arrays?: ArrayState[];
    pointers?: PointerState[];
    graph?: GraphState;
    tree?: TreeState;
    dpTable?: DPState;
    message: string;
}

export interface ComplexityMetrics {
    inputSize: number;
    executionTime: number; // in ms
    memoryUsage: number; // in MB
}
