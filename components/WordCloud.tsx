
import React, { useEffect, useRef, useState } from 'react';
import type { Word, WordCloudData } from '../types';

declare const d3: any;

interface WordCloudProps {
  data: WordCloudData;
}

const BubbleChart: React.FC<{ words: Word[], title: string, colorScheme: readonly string[] }> = ({ words, title, colorScheme }) => {
    const ref = useRef<SVGSVGElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const resizeObserver = new ResizeObserver(entries => {
            if (entries[0]) {
                const { width, height } = entries[0].contentRect;
                setSize({ width, height });
            }
        });
        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }
        return () => resizeObserver.disconnect();
    }, []);

    useEffect(() => {
        if (!words || words.length === 0 || !ref.current || size.width === 0 || size.height === 0) return;

        const svg = d3.select(ref.current);
        svg.selectAll("*").remove(); // Clear previous render

        const { width, height } = size;

        const root = d3.hierarchy({ children: words }).sum((d: any) => d.value);

        const pack = d3.pack()
            .size([width - 2, height - 2])
            .padding(3);

        const nodes = pack(root).leaves();

        const color = d3.scaleOrdinal(colorScheme);
        
        const minRadius = d3.min(nodes, (d:any) => d.r) || 1;
        const maxRadius = d3.max(nodes, (d:any) => d.r) || 1;
        
        const fontSizeScale = d3.scaleSqrt()
            .domain([minRadius, maxRadius])
            .range([8, 20]);

        const node = svg.selectAll("g")
            .data(nodes)
            .join("g")
            .attr("transform", (d: any) => `translate(${d.x + 1},${d.y + 1})`);

        node.append("circle")
            .attr("r", (d: any) => d.r)
            .attr("fill", (d: any, i: number) => color(i.toString()))
            .attr("fill-opacity", 0.7);

        node.append("text")
            .attr("text-anchor", "middle")
            .attr("dy", "0.3em")
            .style("font-size", (d: any) => `${fontSizeScale(d.r)}px`)
            .style("fill", "#ffffff")
            .style("pointer-events", "none")
            .selectAll("tspan")
            .data((d: any) => d.data.text.split(/(?=[A-Z][a-z])|\s+/g))
            .join("tspan")
            .attr("x", 0)
            .attr("y", (d, i, nodes) => `${i - nodes.length / 2 + 0.8}em`)
            .text((d: any) => d);
            
    }, [words, size, colorScheme]);

    return (
        <div ref={containerRef} className="w-full h-full">
            <h3 className="text-lg font-bold text-slate-300 text-center mb-2">{title}</h3>
            <svg ref={ref} width={size.width} height={size.height - 30}></svg>
        </div>
    );
};


export const WordCloud: React.FC<WordCloudProps> = ({ data }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg h-96 flex flex-col space-y-4">
        <h2 className="text-2xl font-bold text-sky-400 text-center">Frequent Keywords</h2>
        <div className="grid grid-cols-2 gap-4 flex-grow h-full">
           <div className="h-full">
              <BubbleChart words={data.praises} title="Praises" colorScheme={d3.schemeGreens[9]} />
           </div>
           <div className="h-full">
              <BubbleChart words={data.complaints} title="Complaints" colorScheme={d3.schemeReds[9]}/>
           </div>
        </div>
    </div>
  );
};
