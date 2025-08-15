// Demoucron (par niveaux) pour DAG : calcul de chemin min/max source->cible.
// 1) Niveaux via in-degrés (méthode Demoucron/Kahn)
// 2) Propagation des distances selon ordre topologique
// 3) Détection simple de cycle si tous les sommets ne sont pas classés

export function buildLevels(nodes, edges){
  const inDeg = Object.fromEntries(nodes.map(n => [n, 0]));
  edges.forEach(e => { inDeg[e.to] = (inDeg[e.to] ?? 0) + 1; });

  const levels = [];
  let current = nodes.filter(n => (inDeg[n] ?? 0) === 0);
  const visited = new Set();

  while(current.length){
    levels.push([...current]);
    const next = [];
    current.forEach(n => {
      visited.add(n);
      edges.filter(e => e.from === n).forEach(e => {
        inDeg[e.to] -= 1;
        if (inDeg[e.to] === 0) next.push(e.to);
      });
    });
    current = next;
  }

  return levels;
}

export function demoucronDag(nodes, edges, source, target, mode='min'){
  const levels = buildLevels(nodes, edges);
  const order = levels.flat();
  if(order.length !== nodes.length){
    return { mode, source, target, distance: null, path: [], pathSet: new Set(), cycleInfo: { message: 'Cycle détecté (niveaux incomplets)', levels } };
  }

  const dist = Object.fromEntries(nodes.map(n => [n, mode==='min'? Infinity : -Infinity]));
  const pred = Object.fromEntries(nodes.map(n => [n, null]));
  if(!nodes.includes(source) || !nodes.includes(target)){
    return { mode, source, target, distance: null, path: [], pathSet: new Set(), cycleInfo: { message: 'Source ou cible absente', nodes } };
  }
  dist[source] = 0;

  order.forEach(u => {
    edges.filter(e => e.from === u).forEach(({from, to, weight}) => {
      if (dist[from] !== (mode==='min'? Infinity : -Infinity)){
        const cand = dist[from] + Number(weight);
        const better = (mode==='min') ? cand < dist[to] : cand > dist[to];
        if (better){
          dist[to] = cand;
          pred[to] = from;
        }
      }
    });
  });

  // chemin
  const path = [];
  const pathSet = new Set();
  if (dist[target] === (mode==='min'? Infinity : -Infinity)){
    return { mode, source, target, distance: null, path: [], pathSet, cycleInfo: null };
  }
  let cur = target;
  while(cur){
    path.unshift(cur);
    const p = pred[cur];
    if(p) pathSet.add(p + '->' + cur);
    cur = p;
  }
  return { mode, source, target, distance: dist[target], path, pathSet, cycleInfo: null };
}
