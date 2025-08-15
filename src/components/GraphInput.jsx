import React, { useEffect, useState } from 'react';

export default function GraphInput({
  nodes, setNodes,
  edges, setEdges,
  source, setSource,
  target, setTarget,
  mode, setMode,
  onProcess
}){
  const [nodesText, setNodesText] = useState(nodes.join(','));
  const [edgesText, setEdgesText] = useState(edges.map(e => `${e.from},${e.to},${e.weight}`).join('\n'));

  useEffect(() => setNodesText(nodes.join(',')), [nodes]);
  useEffect(() => setEdgesText(edges.map(e => `${e.from},${e.to},${e.weight}`).join('\n')), [edges]);

  const apply = () => {
    const n = nodesText.split(',').map(s => s.trim()).filter(Boolean);
    const e = edgesText.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
      const [from,to,w] = line.split(',').map(s => s.trim());
      return { from, to, weight: parseFloat(w) };
    });
    setNodes(n);
    setEdges(e);
    if(!n.includes(source)) setSource(n[0] || '');
    if(!n.includes(target)) setTarget(n[n.length-1] || '');
  };

  return (
    <div>
      <h2>Saisie du graphe</h2>
      <div className="row">
        <label>Sommets</label>
        <input value={nodesText} onChange={e=>setNodesText(e.target.value)} placeholder="Ex: A,B,C,D,E"/>
      </div>
      <div className="row">
        <label>Arêtes (une par ligne)</label>
        <textarea value={edgesText} onChange={e=>setEdgesText(e.target.value)} placeholder="Ex:\nA,B,2\nA,C,5\nB,D,4"/>
      </div>
      <div className="row">
        <div style={{flex:1}}>
          <label>Source</label>
          <input value={source} onChange={e=>setSource(e.target.value.trim())}/>
        </div>
        <div style={{flex:1}}>
          <label>Cible</label>
          <input value={target} onChange={e=>setTarget(e.target.value.trim())}/>
        </div>
      </div>
      <div className="row" style={{justifyContent:'space-between'}}>
        <div className="row">
          <label>Mode</label>
          <select value={mode} onChange={e=>setMode(e.target.value)}>
            <option value="min">Chemin minimal</option>
            <option value="max">Chemin maximal</option>
          </select>
        </div>
        <div className="row">
          <button className="secondary" onClick={apply}>Appliquer</button>
          <button onClick={onProcess}>Calculer</button>
        </div>
      </div>
    </div>
  );
}