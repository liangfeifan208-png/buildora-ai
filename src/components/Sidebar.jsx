export default function Sidebar() {
  return (
    <div className="w-64 bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold mb-6">Buildora AI</h1>

      <ul className="space-y-4 text-gray-600">
        <li className="font-semibold text-black">⚡ 文案生成</li>
        <li>📜 历史记录</li>
        <li>⭐ 我的收藏</li>
        <li>👑 会员中心</li>
      </ul>

      <div className="mt-10 p-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl">
        <p className="text-sm mb-2">开通会员</p>
        <button className="bg-white text-black px-3 py-1 rounded">
          立即升级
        </button>
      </div>
    </div>
  )
}
