import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { characters, relationships, Character, Relationship } from '../data/houseData';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Activity, Heart, Briefcase, Users, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

interface Node extends d3.SimulationNodeDatum, Character {}
interface Link extends d3.SimulationLinkDatum<Node> {
  type: Relationship['type'];
  description: string;
}

export const SocialGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<Relationship['type'] | 'all'>('all');

  const filteredCharacters = characters.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3.select(svgRef.current)
      .attr('viewBox', [0, 0, width, height])
      .attr('width', width)
      .attr('height', height);

    svg.selectAll('*').remove();

    const g = svg.append('g');

    // Zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    zoomRef.current = zoom;
    svg.call(zoom);

    const nodes: Node[] = characters.map(c => ({ ...c }));
    const links: Link[] = relationships.map(r => ({
      source: r.source,
      target: r.target,
      type: r.type,
      description: r.description
    }));

    const simulation = d3.forceSimulation<Node>(nodes)
      .force('link', d3.forceLink<Node, Link>(links).id(d => d.id).distance(150))
      .force('charge', d3.forceManyBody().strength(-800))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(60));

    const link = g.append('g')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', d => {
        switch (d.type) {
          case 'romantic': return '#ef4444';
          case 'friend': return '#3b82f6';
          case 'family': return '#10b981';
          case 'rival': return '#f59e0b';
          default: return '#94a3b8';
        }
      })
      .attr('stroke-opacity', 0.6)
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', d => d.type === 'colleague' ? '5,5' : 'none');

    const node = g.append('g')
      .selectAll('.node')
      .data(nodes)
      .join('g')
      .attr('class', 'node')
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        setSelectedCharacter(d);
      })
      .on('mouseenter', (event, d) => {
        setHoveredNode(d.id);
      })
      .on('mouseleave', () => {
        setHoveredNode(null);
      })
      .call(d3.drag<SVGGElement, Node>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as any);

    // Node circles
    node.append('circle')
      .attr('r', d => {
        if (d.id === 'house') return 45;
        if (d.id === 'wilson' || d.id === 'cuddy') return 40;
        return 35;
      })
      .attr('fill', '#1e293b')
      .attr('stroke', d => {
        if (d.id === 'house') return '#ef4444';
        if (d.id === 'wilson' || d.id === 'cuddy') return '#3b82f6';
        return '#64748b';
      })
      .attr('stroke-width', d => (d.id === 'house' || d.id === 'wilson' || d.id === 'cuddy') ? 3 : 2);

    // Node Initials instead of images
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('fill', '#f8fafc')
      .attr('font-size', d => (d.id === 'house') ? '20px' : '16px')
      .attr('font-weight', '700')
      .attr('class', 'pointer-events-none uppercase')
      .text(d => d.name.split(' ').map(n => n[0]).join(''));

    // Node labels
    node.append('text')
      .attr('dy', d => {
        if (d.id === 'house') return 65;
        if (d.id === 'wilson' || d.id === 'cuddy') return 55;
        return 50;
      })
      .attr('text-anchor', 'middle')
      .attr('fill', '#f8fafc')
      .attr('font-size', '12px')
      .attr('font-weight', '500')
      .attr('class', 'pointer-events-none')
      .text(d => d.name);

    simulation.on('tick', () => {
      link
        .attr('x1', d => (d.source as any).x)
        .attr('y1', d => (d.source as any).y)
        .attr('x2', d => (d.target as any).x)
        .attr('y2', d => (d.target as any).y);

      node
        .attr('transform', d => `translate(${d.x},${d.y})`);
    });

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

    return () => {
      simulation.stop();
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-[#0f172a] overflow-hidden font-sans" ref={containerRef}>
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <svg ref={svgRef} className="w-full h-full" />

      {/* Legend */}
      <div className="absolute bottom-6 left-6 p-4 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-xl space-y-2 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" /> <span>Prijateljstvo</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" /> <span>Romansa</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500" /> <span>Obitelj</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500" /> <span>Rivalstvo</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-slate-400" /> <span>Suradnik (Isprekidano)</span>
        </div>
      </div>

      {/* Header */}
      <div className="absolute top-6 left-6 z-10">
        <h1 className="text-3xl font-bold text-white tracking-tighter flex items-center gap-3">
          <Activity className="text-red-500" />
          DR. HOUSE MREŽA ANALIZE
        </h1>
        <p className="text-slate-400 text-sm mt-1 font-mono uppercase">MAPA RELACIJA DIJAGNOSTIČKOG ODJELA // V2.0</p>
      </div>

      {/* Search and Controls */}
      <div className="absolute top-6 right-6 z-10 flex flex-col items-end gap-4">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Pretraži lika..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-red-500 transition-all backdrop-blur-md"
          />
          <AnimatePresence>
            {searchQuery && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl overflow-hidden z-30"
              >
                {filteredCharacters.length > 0 ? (
                  filteredCharacters.map(c => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedCharacter(c);
                        setSearchQuery('');
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400 group-hover:text-white border border-slate-700 uppercase">
                        {c.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span>{c.name}</span>
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-2 text-xs text-slate-500 italic">No results found</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <button 
          onClick={() => {
            if (svgRef.current && zoomRef.current) {
              d3.select(svgRef.current)
                .transition()
                .duration(750)
                .call(zoomRef.current.transform, d3.zoomIdentity);
            }
          }}
          className="px-3 py-1.5 bg-slate-900/80 border border-slate-700 rounded-lg text-[10px] uppercase tracking-widest text-slate-400 hover:text-white hover:border-slate-500 transition-all backdrop-blur-md"
        >
          Resetiraj prikaz
        </button>
      </div>
      <AnimatePresence>
        {selectedCharacter && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute top-0 right-0 w-full md:w-96 h-full bg-slate-900 border-l border-slate-700 shadow-2xl z-20 flex flex-col"
          >
            <div className="p-6 flex justify-between items-center border-bottom border-slate-800">
              <h2 className="text-xl font-bold text-white uppercase tracking-widest">Profil Analize</h2>
              <button 
                onClick={() => setSelectedCharacter(null)}
                className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-950 flex items-center justify-center group">
                <div className="absolute inset-0 opacity-20 pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(#ef4444 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                
                <div className="text-center z-10 transition-transform duration-500 group-hover:scale-110">
                  <div className="w-24 h-24 mx-auto rounded-full bg-slate-900 border-4 border-slate-800 flex items-center justify-center shadow-2xl mb-4 group-hover:border-red-500/50 transition-colors">
                    <span className="text-4xl font-black text-white tracking-widest uppercase">
                      {selectedCharacter.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-white uppercase tracking-tight">{selectedCharacter.name}</h3>
                  <p className="text-red-500 font-mono text-[10px] uppercase tracking-[0.3em] mt-1">{selectedCharacter.role}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <Briefcase size={18} className="text-slate-500" />
                  <div>
                    <p className="text-[10px] uppercase text-slate-500 font-bold">Specijalizacija</p>
                    <p className="text-sm">{selectedCharacter.specialty}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-slate-300">
                  <User size={18} className="text-slate-500 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase text-slate-500 font-bold">Psihološki profil i analiza</p>
                    <p className="text-sm leading-relaxed text-slate-400">{selectedCharacter.description}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Zap size={14} className="text-amber-500" />
                  Ključni citati
                </h4>
                <div className="space-y-3">
                  {selectedCharacter.quotes.map((quote, i) => (
                    <div key={i} className="p-4 bg-slate-800/50 border-l-2 border-red-500 rounded-r-lg italic text-slate-300 text-sm">
                      "{quote}"
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Users size={14} className="text-blue-500" />
                  Relacijske dinamike
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {relationships
                    .filter(r => r.source === selectedCharacter.id || r.target === selectedCharacter.id)
                    .map((r, i) => {
                      const otherId = r.source === selectedCharacter.id ? r.target : r.source;
                      const otherChar = characters.find(c => c.id === otherId);
                      return (
                        <div key={i} className="p-3 bg-slate-800/30 rounded-lg border border-slate-700/50 flex items-center gap-3">
                          <div className={cn(
                            "w-2 h-2 rounded-full",
                            r.type === 'romantic' ? 'bg-red-500' :
                            r.type === 'friend' ? 'bg-blue-500' :
                            r.type === 'family' ? 'bg-emerald-500' :
                            r.type === 'rival' ? 'bg-amber-500' : 'bg-slate-400'
                          )} />
                          <div className="flex-1">
                            <p className="text-xs font-bold text-white">{otherChar?.name}</p>
                            <p className="text-[10px] text-slate-500 italic">{r.description}</p>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
