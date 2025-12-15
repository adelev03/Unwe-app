import React, { useState, useMemo } from 'react';
import { MapPin, Navigation, ArrowRight } from 'lucide-react';
import { MAP_NODES, MAP_EDGES } from '../constants';
import { MapNode } from '../types';

export const IndoorMap: React.FC = () => {
  const [startNodeId, setStartNodeId] = useState<string>('main_entrance');
  const [endNodeId, setEndNodeId] = useState<string>('room_2005');
  const [showPath, setShowPath] = useState(false);

  // Simple Dijkstra/BFS implementation for pathfinding
  const path = useMemo(() => {
    if (!showPath) return [];

    const graph = new Map<string, string[]>();
    
    // Build adjacency list
    MAP_EDGES.forEach(edge => {
      if (!graph.has(edge.from)) graph.set(edge.from, []);
      if (!graph.has(edge.to)) graph.set(edge.to, []);
      graph.get(edge.from)?.push(edge.to);
      graph.get(edge.to)?.push(edge.from); // Undirected
    });

    const queue: string[][] = [[startNodeId]];
    const visited = new Set<string>();
    visited.add(startNodeId);

    while (queue.length > 0) {
      const currentPath = queue.shift()!;
      const node = currentPath[currentPath.length - 1];

      if (node === endNodeId) {
        return currentPath;
      }

      const neighbors = graph.get(node) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([...currentPath, neighbor]);
        }
      }
    }
    return [];
  }, [startNodeId, endNodeId, showPath]);

  const getNode = (id: string) => MAP_NODES.find(n => n.id === id);

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <h2 className="text-xl font-bold text-unwe mb-4 flex items-center">
          <Navigation className="mr-2" /> Навигация в УНСС
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-2 items-center">
          <div className="flex flex-col">
            <label className="text-xs text-gray-500 mb-1">Начална точка</label>
            <select 
              value={startNodeId} 
              onChange={(e) => { setStartNodeId(e.target.value); setShowPath(false); }}
              className="p-2 border border-gray-300 rounded bg-white text-sm"
            >
              {MAP_NODES.map(node => (
                <option key={node.id} value={node.id}>{node.label}</option>
              ))}
            </select>
          </div>

          <div className="hidden md:flex justify-center text-gray-400">
            <ArrowRight />
          </div>

          <div className="flex flex-col">
            <label className="text-xs text-gray-500 mb-1">Крайна точка</label>
            <select 
               value={endNodeId} 
               onChange={(e) => { setEndNodeId(e.target.value); setShowPath(false); }}
               className="p-2 border border-gray-300 rounded bg-white text-sm"
            >
              {MAP_NODES.filter(n => n.id !== startNodeId).map(node => (
                <option key={node.id} value={node.id}>{node.label}</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          onClick={() => setShowPath(true)}
          className="mt-4 w-full bg-unwe text-white py-2 rounded font-semibold hover:bg-unwe-dark transition shadow-sm"
        >
          Покажи маршрут
        </button>
      </div>

      <div className="relative flex-grow bg-gray-100 min-h-[400px] overflow-hidden">
        {/* Map Visualization */}
        <div className="absolute inset-0 p-4">
           {/* SVG Overlay for Connections */}
           <svg className="w-full h-full pointer-events-none absolute inset-0 z-10">
              {/* Draw All Connections faint */}
              {MAP_EDGES.map((edge, i) => {
                const n1 = getNode(edge.from);
                const n2 = getNode(edge.to);
                if (!n1 || !n2) return null;
                return (
                  <line 
                    key={i}
                    x1={`${n1.x}%`} y1={`${n1.y}%`}
                    x2={`${n2.x}%`} y2={`${n2.y}%`}
                    stroke="#e5e7eb"
                    strokeWidth="4"
                  />
                )
              })}

              {/* Draw Active Path */}
              {path.length > 1 && path.map((nodeId, i) => {
                if (i === path.length - 1) return null;
                const nextId = path[i + 1];
                const n1 = getNode(nodeId);
                const n2 = getNode(nextId);
                if (!n1 || !n2) return null;
                return (
                  <line 
                    key={`path-${i}`}
                    x1={`${n1.x}%`} y1={`${n1.y}%`}
                    x2={`${n2.x}%`} y2={`${n2.y}%`}
                    stroke="#10b981" // Emerald 500
                    strokeWidth="6"
                    strokeLinecap="round"
                    className="animate-pulse"
                  />
                )
              })}
           </svg>

           {/* Draw Nodes */}
           {MAP_NODES.map(node => {
             const isStart = node.id === startNodeId;
             const isEnd = node.id === endNodeId;
             const inPath = path.includes(node.id);
             
             let bgColor = "bg-white border-gray-400";
             let scale = "scale-100";
             let zIndex = "z-20";

             if (isStart) {
                bgColor = "bg-blue-500 border-blue-600 text-white";
                scale = "scale-125";
                zIndex = "z-30";
             } else if (isEnd) {
                bgColor = "bg-unwe border-unwe-dark text-white";
                scale = "scale-125";
                zIndex = "z-30";
             } else if (inPath) {
                bgColor = "bg-green-500 border-green-600 text-white";
                zIndex = "z-25";
             }

             return (
               <div 
                 key={node.id}
                 className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${zIndex}`}
                 style={{ left: `${node.x}%`, top: `${node.y}%` }}
               >
                 <div className={`flex flex-col items-center group`}>
                   <div className={`w-4 h-4 rounded-full border-2 shadow-sm ${bgColor} ${scale}`}></div>
                   <span className={`mt-1 text-[10px] px-1 rounded bg-white/80 font-medium whitespace-nowrap shadow-sm ${isStart || isEnd ? 'text-black font-bold' : 'text-gray-500'}`}>
                     {node.label}
                   </span>
                 </div>
               </div>
             )
           })}
        </div>
      </div>
    </div>
  );
};