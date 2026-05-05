export default function ResultCard({ result }) {
  return (
    <div className="bg-white mt-6 p-6 rounded-2xl shadow">
      <h3 className="font-semibold mb-3">生成结果</h3>

      <pre className="whitespace-pre-wrap text-sm text-gray-800">
        {result}
      </pre>

      <button
        onClick={() => {
          navigator.clipboard.writeText(result)
          alert('已复制')
        }}
        className="mt-4 w-full border py-2 rounded-xl"
      >
        📋 复制
      </button>
    </div>
  )
}
