'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { GraphState } from '../../../../shared/types';

interface GraphVisualizerProps {
    graph: GraphState;
}

export const GraphVisualizer: React.FC<GraphVisualizerProps> = ({ graph }) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const simulationRef = useRef<d3.Simulation<any, any> | null>(null);

    useEffect(() => {
        if (!svgRef.current || !graph) return;

        const width = 600;
        const height = 400;
        const svg = d3.select(svgRef.current)
            .attr('width', width)
            .attr('height', height)
            .attr('viewBox', [0, 0, width, height])
            .attr('style', 'max-width: 100%; height: auto;');

        // Initialize groups if they don't exist
        if (svg.select('.links').empty()) {
            svg.append('g').attr('class', 'links');
            svg.append('g').attr('class', 'edge-labels');
            svg.append('g').attr('class', 'nodes');
            svg.append('g').attr('class', 'labels');
        }

        // Initialize simulation once
        if (!simulationRef.current) {
            simulationRef.current = d3.forceSimulation()
                .force('link', d3.forceLink().id((d: any) => d.id).distance(100))
                .force('charge', d3.forceManyBody().strength(-400))
                .force('center', d3.forceCenter(width / 2, height / 2));
        }

        const simulation = simulationRef.current;

        // Merge old node coordinates into new graph nodes to preserve positions
        const oldNodes = new Map(simulation.nodes().map((n: any) => [n.id, n]));
        const nodesData = graph.nodes.map(n => {
            const old = oldNodes.get(n.id);
            if (old) {
                return { ...old, ...n, x: old.x, y: old.y, vx: old.vx, vy: old.vy };
            }
            return { ...n };
        });

        // Copy edges so D3 can safely mutate source/target into objects
        const edgesData = graph.edges.map(e => ({ ...e }));

        // Update simulation data
        simulation.nodes(nodesData);
        (simulation.force('link') as any).links(edgesData);
        
        // Slightly heat the simulation if it's completely cold to let new edges settle
        // But if it's just a color update, alpha stays small so it doesn't jump!
        if (oldNodes.size !== nodesData.length) {
            simulation.alpha(0.3).restart();
        } else {
            simulation.alpha(0.05).restart();
        }

        // Bind Edges
        const link = svg.select('.links')
            .selectAll<SVGLineElement, any>('line')
            .data(edgesData, d => (typeof d.source === 'object' ? d.source.id : d.source) + '-' + (typeof d.target === 'object' ? d.target.id : d.target))
            .join('line')
            .attr('stroke', '#6b7280')
            .attr('stroke-opacity', 0.6)
            .attr('stroke-width', 2);

        // Bind Edge Labels
        const edgeLabel = svg.select('.edge-labels')
            .selectAll<SVGTextElement, any>('text')
            .data(edgesData, d => (typeof d.source === 'object' ? d.source.id : d.source) + '-' + (typeof d.target === 'object' ? d.target.id : d.target))
            .join('text')
            .text(d => d.weight !== undefined ? d.weight : '')
            .attr('font-size', '11px')
            .attr('fill', '#9ca3af')
            .attr('text-anchor', 'middle')
            .style('pointer-events', 'none');

        // Bind Nodes
        const node = svg.select('.nodes')
            .selectAll<SVGCircleElement, any>('circle')
            .data(nodesData, d => d.id)
            .join('circle')
            .attr('r', 20)
            .attr('stroke', '#fff')
            .attr('stroke-width', 1.5)
            .attr('fill', d => d.color || '#3b82f6')
            .call(drag(simulation) as any);

        // Bind Labels
        const label = svg.select('.labels')
            .selectAll<SVGTextElement, any>('text')
            .data(nodesData, d => d.id)
            .join('text')
            .text(d => d.label)
            .attr('font-size', '12px')
            .attr('text-anchor', 'middle')
            .attr('dy', '.3em')
            .attr('fill', 'white')
            .style('pointer-events', 'none');

        // Tick function to update positions
        simulation.on('tick', () => {
            const radius = 20;

            node.attr('cx', d => {
                d.x = Math.max(radius, Math.min(width - radius, d.x));
                return d.x;
            })
            .attr('cy', d => {
                d.y = Math.max(radius, Math.min(height - radius, d.y));
                return d.y;
            });

            link.attr('x1', d => d.source.x)
                .attr('y1', d => d.source.y)
                .attr('x2', d => d.target.x)
                .attr('y2', d => d.target.y);

            edgeLabel.attr('x', d => (d.source.x + d.target.x) / 2)
                     .attr('y', d => (d.source.y + d.target.y) / 2 - 5);

            label.attr('x', d => d.x)
                 .attr('y', d => d.y);
        });

    }, [graph]);

    // Cleanup simulation on unmount
    useEffect(() => {
        return () => {
            if (simulationRef.current) {
                simulationRef.current.stop();
            }
        };
    }, []);

    // Drag behavior for nodes
    const drag = (simulation: any) => {
        function dragstarted(event: any) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            event.subject.fx = event.subject.x;
            event.subject.fy = event.subject.y;
        }

        function dragged(event: any) {
            event.subject.fx = event.x;
            event.subject.fy = event.y;
        }

        function dragended(event: any) {
            if (!event.active) simulation.alphaTarget(0);
            event.subject.fx = null;
            event.subject.fy = null;
        }

        return d3.drag()
            .on('start', dragstarted)
            .on('drag', dragged)
            .on('end', dragended);
    }

    return (
        <div className="flex justify-center items-center w-full h-full bg-transparent rounded-lg p-4">
            <svg ref={svgRef}></svg>
        </div>
    );
};
