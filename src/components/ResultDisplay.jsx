import React from 'react';

export default function ResultDisplay({ result, cycleInfo }){
  if (cycleInfo){
    return (
      <div className="result">
        <h3>Résultat</h3>
        <div className="badge">Attention</div>
        <p>Le graphe semble contenir un cycle — l'algorithme de Demoucron nécessite un DAG (graphe sans cycle).</p>
        <pre>{JSON.stringify(cycleInfo, null, 2)}</pre>
      </div>
    );
  }
  if (!result){
    return <div className="result"><h3>Résultat</h3><p>Aucun calcul encore.</p></div>;
  }
  return (
    <div className="result">
      <h3>Résultat</h3>
      <div className="list">
        <span className="badge">Mode: {result.mode === 'min' ? 'Minimal' : 'Maximal'}</span>
        <span className="badge">Distance: {result.distance}</span>
      </div>
      <div>
        <strong>Chemin:</strong>
        <pre>{result.path.join(' → ')}</pre>
      </div>
    </div>
  );
}