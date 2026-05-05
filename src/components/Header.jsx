import { supabase } from '../supabaseClient'

export default function Header({ user }) {
  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.reload()
  }

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          你好，{user?.email?.split('@')[0] || '用户'}
        </h2>
        <p className="text-sm text-gray-400 mt-1">输入商品名称，AI 自动生成营销文案</p>
      </div>
      <button
        onClick={handleLogout}
        className="text-sm text-gray-400 hover:text-red-500 transition cursor-pointer"
      >
        退出登录
      </button>
    </div>
  )
}
