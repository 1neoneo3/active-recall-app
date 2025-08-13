import Link from "next/link";

export default function Home() {
  return (
    <div className="py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">アクティブ・リコール学習アプリへようこそ</h2>
        <p className="text-lg text-gray-600 mb-6">
          効果的な記憶学習のための間隔反復システム
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-3 text-blue-600">📚 学習開始</h3>
          <p className="text-gray-600 mb-4">
            カードを使った効率的な学習を始めましょう
          </p>
          <Link
            href="/study"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            学習を始める
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-3 text-green-600">✏️ カード管理</h3>
          <p className="text-gray-600 mb-4">
            学習カードの追加・編集・削除を行います
          </p>
          <Link
            href="/cards"
            className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            カードを管理
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-3 text-purple-600">📊 学習統計</h3>
          <p className="text-gray-600 mb-4">
            学習の進捗と成果を確認できます
          </p>
          <button
            disabled
            className="inline-block bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed"
          >
            準備中
          </button>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-3">アクティブ・リコールとは？</h3>
        <p className="text-gray-700 leading-relaxed">
          アクティブ・リコールは能動的な思い出しによる学習法で、単純な再読よりも遥かに効果的な記憶定着を実現します。
          このアプリでは間隔反復アルゴリズムを使用し、忘却曲線に基づいて最適なタイミングで復習を促進します。
        </p>
      </div>
    </div>
  );
}
