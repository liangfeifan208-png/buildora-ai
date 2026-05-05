import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Generator({ setResult, user }) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    if (!input) return alert('请输入商品名称')

    setLoading(true)

    // 👉 模拟AI（下一步换真实AI）
    const text = `🔥爆款${input}

【核心卖点】
✔ 高颜值设计
✔ 性价比超高
✔ 限时优惠

👉 立即下单！`

    setResult(text)

    // 👉 存数据库
    await supabase.from('ai_contents').insert([
      {
        user_id: user.id,
        product_name: input,
        content: text,
      },
    ])

    setLoading(false)
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="输入商品名称"
        className="w-full p-4 border rounded-xl mb-4"
      />

      <button
        onClick={generate}
        className="w-full bg-black text-white py-3 rounded-xl"
      >
        {loading ? '生成中...' : '一键生成'}
      </button>

      <p className="text-xs text-gray-400 mt-2 text-center">
        每日免费3次
      </p>
    </div>
  )
}
