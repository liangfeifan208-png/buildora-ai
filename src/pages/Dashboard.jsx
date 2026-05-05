import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Generator from '../components/Generator'
import ResultCard from '../components/ResultCard'
import HistoryList from '../components/HistoryList'
import { useState } from 'react'

export default function Dashboard({ user }) {
  const [result, setResult] = useState('')

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-6">
        <Header user={user} />

        <div className="max-w-3xl mx-auto">
          <Generator setResult={setResult} user={user} />

          {result && <ResultCard result={result} />}

          <HistoryList user={user} />
        </div>
      </div>
    </div>
  )
}
