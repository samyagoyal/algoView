'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { TreeState } from '../../../../shared/types';

interface TreeVisualizerProps {
    tree: TreeState;
}

export const TreeVisualizer: React.FC<TreeVisualizerProps> = ({ tree }) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current || !tree || !tree.rootId) return;

        const width = 800;
        const height = 500;
        const svg = d3.select(svgRef.current)
            .attr('width', width)
            .attr('height', height)
            .attr('viewBox', [0, 0, width, height])
            .attr('style', 'max-width: 100%; height: auto;');

        svg.selectAll('*').remove();

        // Convert flat edges/nodes to hierarchical data
        const stratify = d3.stratify<any>()
            .id(d => d.id)
            .parentId(d => {
                const edge = tree.edges.find(e => e.target === d.id);
                return edge ? edge.source : null;
            });

        let root;
        try {
            root = stratify(tree.nodes);
        } catch (e) {
            console.error('Invalid tree structure:', e);
            return;
        }

        const treeLayout = d3.tree().size([width - 100, height - 100]);
        treeLayout(root as any);

        const g = svg.append('g').attr('transform', 'translate(50,50)');

        // Draw Links
        g.selectAll('.link')
            .data((root as any).links())
            .join('path')
            .attr('class', 'link')
            .attr('fill', 'none')
            .attr('stroke', '#6b7280')
            .attr('stroke-width', 2)
            .attr('d', d3.linkVertical()
                .x((d: any) => d.x)
                .y((d: any) => d.y) as any
            );

        // Draw Nodes
        const node = g.selectAll('.node')
            .data((root as any).descendants())
            .join('g')
            .attr('class', 'node')
            .attr('transform', (d: any) => `translate(${d.x},${d.y})`);

        node.append('circle')
            .attr('r', 20)
            .attr('fill', (d: any) => d.data.color || '#10b981')
            .attr('stroke', '#fff')
            .attr('stroke-width', 2);

        node.append('text')
            .attr('dy', '0.31em')
            .attr('text-anchor', 'middle')
            .attr('fill', 'white')
            .attr('font-size', '14px')
            .attr('font-family', 'monospace')
            .text((d: any) => d.data.label);

    }, [tree]);

    return (
        <div className="flex justify-center items-center w-full h-full bg-transparent rounded-lg p-4">
            <svg ref={svgRef}></svg>
        </div>
    );
};
