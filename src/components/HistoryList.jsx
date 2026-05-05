import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function HistoryList({ user }) {
  const [list, setList] = useState([])

  const fetchData = async () => {
    const { data } = await supabase
      .from('ai_contents')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    setList(data || [])
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="mt-10">
      <h3 className="font-bold mb-4">历史记录</h3>

      <div className="space-y-3">
        {list.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow"
          >
            <p className="font-medium">{item.product_name}</p>
            <p className="text-sm text-gray-600 line-clamp-2">
              {item.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
