import React, { useMemo } from 'react';
import ReactFlow, { Background, Controls, MiniMap } from 'react-flow-renderer';

export default function GraphDisplay({ nodes, edges, levels, result, source, target }){
  const positioned = useMemo(() => {
    const spacingX = 220;
    const spacingY = 110;
    const rfNodes = [];
    const rfEdges = [];

    levels.forEach((levelNodes, levelIndex) => {
      levelNodes.forEach((n, idx) => {
        rfNodes.push({
          id: n,
          data: { label: n },
          position: { x: 40 + levelIndex * spacingX, y: 40 + idx * spacingY },
          style: {
            borderRadius: 12,
            padding: 8,
            background: n===source? '#0a2b12' : n===target? '#2a0a0a':'#0f1426',
            color: '#e6ecff',
            border: '1px solid rgba(255,255,255,.14)',
            boxShadow: '0 6px 18px rgba(0,0,0,.25)',
            width: 48, textAlign: 'center'
          }
        });
      });
    });

    edges.forEach((e, i) => {
      const isOnPath = result?.pathSet?.has(e.from + '->' + e.to);
      rfEdges.push({
        id: `e-${i}`,
        source: e.from,
        target: e.to,
        label: String(e.weight),
        animated: !!isOnPath,
        style: { stroke: isOnPath ? '#35c759' : '#6d7a99', strokeWidth: isOnPath ? 3 : 1.5 },
        labelBgPadding: [6,3], labelBgBorderRadius: 6, labelBgStyle: { fill: 'rgba(0,0,0,.5)' },
      });
    });

    return { rfNodes, rfEdges };
  }, [nodes, edges, levels, result, source, target]);

  return (
    <div style={{height: 420, borderRadius: 12, overflow: 'hidden'}}>
      <ReactFlow nodes={positioned.rfNodes} edges={positioned.rfEdges} fitView>
        <MiniMap pannable zoomable/>
        <Controls />
        <Background gap={16} />
      </ReactFlow>
    </div>
  );
}