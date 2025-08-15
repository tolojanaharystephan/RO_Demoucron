import React, { useMemo, useState } from 'react';
import GraphInput from './components/GraphInput';
import GraphDisplay from './components/GraphDisplay';
import ResultDisplay from './components/ResultDisplay';
import { demoucronDag, buildLevels } from './algorithms/demoucron';
import './index.css';

export default function App(){
  const [nodes, setNodes] = useState(['A','B','C','D','E']);
  const [edges, setEdges] = useState([
    {from:'A',to:'B',weight:2},
    {from:'A',to:'C',weight:5},
    {from:'B',to:'D',weight:4},
    {from:'C',to:'D',weight:1},
    {from:'D',to:'E',weight:3},
  ]);
  const [source, setSource] = useState('A');
  const [target, setTarget] = useState('E');
  const [mode, setMode] = useState('min');
  const [result, setResult] = useState(null);
  const [cycleInfo, setCycleInfo] = useState(null);

  const levels = useMemo(() => buildLevels(nodes, edges), [nodes, edges]);

  const onProcess = () => {
    const out = demoucronDag(nodes, edges, source, target, mode);
    setResult(out);
    setCycleInfo(out.cycleInfo || null);
  };

  return (
    <div className="container">
      <h1>Algorithme de Demoucron (DAG) — Chemin {mode === 'min' ? 'Minimal' : 'Maximal'}</h1>
      <div className="grid">
        <div className="panel">
          <GraphInput
            nodes={nodes} setNodes={setNodes}
            edges={edges} setEdges={setEdges}
            source={source} setSource={setSource}
            target={target} setTarget={setTarget}
            mode={mode} setMode={setMode}
            onProcess={onProcess}
          />
        </div>
        <div className="panel">
          <GraphDisplay nodes={nodes} edges={edges} levels={levels} result={result} source={source} target={target}/>
          <ResultDisplay result={result} cycleInfo={cycleInfo}/>
        </div>
      </div>
    </div>
  );
}