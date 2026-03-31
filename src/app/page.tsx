'use client';
import { useState } from 'react';
export default function Home() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setLoading(true); setResult('');
    const fd = new FormData(e.currentTarget);
    const res = await fetch('/api/generate', { method: 'POST', body: JSON.stringify({ input: Object.fromEntries(fd) }), headers: { 'Content-Type': 'application/json' } });
    const data = await res.json(); setResult(data.result || 'Error.'); setLoading(false);
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex flex-col items-center justify-center p-8 gap-8">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: 'hsl(225deg, 70%, 65%)' }}>Dungeon Seed Generator</h1>
        <p className="text-gray-400 text-center mb-8">AI-powered procedural dungeon seed and layout designer</p>
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Dungeon Type</label><select name="dungeonType" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-indigo-400"><option selected>Crypt / Tomb</option><option>Underground Cave System</option><option>Abandoned Mine</option><option>Wizard's Tower</option><option>Ancient Ruins</option></select></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Floor Count</label><select name="floorCount" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-indigo-400"><option selected>3-5 floors</option><option>5-8 floors</option><option>8-12 floors</option><option>12+ floors (mega dungeon)</option></select></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Difficulty Curve</label><select name="difficultyCurve" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-indigo-400"><option selected>Linear (steadily harder)</option><option>Spike (boss floors)</option><option>Bell curve (hard middle)</option><option>Random / Chaos</option></select></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Algorithm Preference</label><select name="algorithm" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-indigo-400"><option selected>BSP (Binary Space Partition)</option><option>Cellular Automata</option><option>Drunkard Walk</option><option>Room & Corridor</option><option>Any — AI decides</option></select></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-300 mb-1">Theme</label><input name="theme" required placeholder="e.g. Dwarven stronghold overrun by goblins" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-indigo-400" /></div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all disabled:opacity-50" style={{ backgroundColor: 'hsl(225deg, 70%, 55%)' }}>{loading ? 'Generating...' : 'Generate Dungeon Seed'}</button>
        </form>
        {result && <div className="mt-6 p-4 bg-gray-900 border border-gray-700 rounded-lg text-gray-300 text-sm whitespace-pre-wrap">{result}</div>}
      </div>
    </main>
  );
}
