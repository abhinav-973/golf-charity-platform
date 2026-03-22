import { useState } from 'react'
import { drawService } from '../services/drawService'

export default function AdminDrawPanel() {
  const [running, setRunning] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')

  const handleRunDraw = async () => {
    if (!window.confirm('Are you sure? This will finalize the weekly draw and assign prizes. This cannot be undone.')) return

    setRunning(true)
    setError('')
    
    try {
      const data = await drawService.runDraw()
      if (data.error) throw data.error
      setResults(data)
    } catch (err) {
      setError(err.message || 'An error occurred while running the draw.')
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Draw Control</h1>
            <p className="text-gray-600 mt-2">Execute the weekly lottery and calculate payouts.</p>
          </div>
          <button
            onClick={handleRunDraw}
            disabled={running}
            className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg shadow hover:bg-red-700 transition disabled:opacity-50 whitespace-nowrap"
          >
            {running ? 'Running Draw...' : '🚨 RUN WEEKLY DRAW'}
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg font-medium">
            {error}
          </div>
        )}

        {results && (
          <div className="space-y-8">
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
              <h2 className="text-xl font-bold text-purple-900 mb-4">Draw Results: {results.draw.draw_date}</h2>
              <div className="flex gap-3">
                {results.draw.numbers.map((num, i) => (
                  <div key={i} className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white flex items-center justify-center font-bold text-2xl shadow-md">
                    {num}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 border rounded-lg bg-gray-50 shadow-sm">
                <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-1">Total Prize Pool</h3>
                <p className="text-4xl font-extrabold text-gray-900">£{results.draw.total_prize_pool.toFixed(2)}</p>
                <p className="text-sm text-gray-500 mt-2 font-medium">{results.draw.participant_count} active participants this week</p>
              </div>
              <div className="p-6 border rounded-lg bg-gray-50 shadow-sm">
                <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-1">Jackpot Rollover</h3>
                <p className="text-4xl font-extrabold text-green-600">£{results.jackpotRollover.toFixed(2)}</p>
                <p className="text-sm text-gray-500 mt-2 font-medium">Carried forward to next week's 5-match pool</p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Winners Breakdown</h3>
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100 border-b">
                      <th className="p-4 font-semibold text-gray-700">Match Type</th>
                      <th className="p-4 font-semibold text-gray-700">Total Winners</th>
                      <th className="p-4 font-semibold text-gray-700">Prize Each</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b bg-white">
                      <td className="p-4"><span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-bold">5 Match (Jackpot)</span></td>
                      <td className="p-4 font-medium text-gray-900">{results.winners.fiveMatch}</td>
                      <td className="p-4 font-bold text-green-600">£{results.prizes.fiveMatch.toFixed(2)}</td>
                    </tr>
                    <tr className="border-b bg-gray-50">
                      <td className="p-4"><span className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-sm font-bold">4 Match</span></td>
                      <td className="p-4 font-medium text-gray-900">{results.winners.fourMatch}</td>
                      <td className="p-4 font-bold text-green-600">£{results.prizes.fourMatch.toFixed(2)}</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-4"><span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-bold">3 Match</span></td>
                      <td className="p-4 font-medium text-gray-900">{results.winners.threeMatch}</td>
                      <td className="p-4 font-bold text-green-600">£{results.prizes.threeMatch.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}