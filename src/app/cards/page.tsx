"use client";

import { useState, useEffect } from "react";

interface Card {
  id: string;
  front: string;
  back: string;
  difficulty: number;
  nextReviewDate: Date;
  reviewCount: number;
}

export default function CardsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [formData, setFormData] = useState({
    front: "",
    back: "",
  });

  useEffect(() => {
    loadCards();
  }, []);

  const loadCards = () => {
    const savedCards = localStorage.getItem("activeRecallCards");
    if (savedCards) {
      setCards(JSON.parse(savedCards));
    }
  };

  const saveCards = (newCards: Card[]) => {
    localStorage.setItem("activeRecallCards", JSON.stringify(newCards));
    setCards(newCards);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.front.trim() || !formData.back.trim()) return;

    if (editingCard) {
      // Edit existing card
      const updatedCards = cards.map(card =>
        card.id === editingCard.id
          ? { ...card, front: formData.front, back: formData.back }
          : card
      );
      saveCards(updatedCards);
      setEditingCard(null);
    } else {
      // Add new card
      const newCard: Card = {
        id: Date.now().toString(),
        front: formData.front,
        back: formData.back,
        difficulty: 2.0,
        nextReviewDate: new Date(),
        reviewCount: 0,
      };
      saveCards([...cards, newCard]);
      setShowAddForm(false);
    }

    setFormData({ front: "", back: "" });
  };

  const handleEdit = (card: Card) => {
    setEditingCard(card);
    setFormData({ front: card.front, back: card.back });
    setShowAddForm(false);
  };

  const handleDelete = (cardId: string) => {
    if (confirm("このカードを削除しますか？")) {
      const updatedCards = cards.filter(card => card.id !== cardId);
      saveCards(updatedCards);
    }
  };

  const cancelEdit = () => {
    setEditingCard(null);
    setFormData({ front: "", back: "" });
  };

  const getDueStatus = (nextReviewDate: Date) => {
    const now = new Date();
    const reviewDate = new Date(nextReviewDate);
    const diffDays = Math.ceil((reviewDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) {
      return { text: "復習期限", color: "text-red-600" };
    } else if (diffDays <= 3) {
      return { text: `${diffDays}日後`, color: "text-yellow-600" };
    } else {
      return { text: `${diffDays}日後`, color: "text-green-600" };
    }
  };

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">カード管理</h2>
        <button
          onClick={() => {
            setShowAddForm(true);
            setEditingCard(null);
            setFormData({ front: "", back: "" });
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          新しいカードを追加
        </button>
      </div>

      {(showAddForm || editingCard) && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingCard ? "カードを編集" : "新しいカードを追加"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                問題 (表面)
              </label>
              <textarea
                value={formData.front}
                onChange={(e) => setFormData(prev => ({ ...prev, front: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="問題文を入力してください"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                答え (裏面)
              </label>
              <textarea
                value={formData.back}
                onChange={(e) => setFormData(prev => ({ ...prev, back: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="答えを入力してください"
                required
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                {editingCard ? "更新" : "追加"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  cancelEdit();
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
              >
                キャンセル
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {cards.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>カードがありません。新しいカードを追加してください。</p>
          </div>
        ) : (
          cards.map((card) => {
            const dueStatus = getDueStatus(card.nextReviewDate);
            return (
              <div key={card.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="mb-2">
                      <strong className="text-gray-700">問題:</strong>
                      <div className="mt-1 p-2 bg-gray-50 rounded">{card.front}</div>
                    </div>
                    <div className="mb-2">
                      <strong className="text-gray-700">答え:</strong>
                      <div className="mt-1 p-2 bg-gray-50 rounded">{card.back}</div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <div className="flex gap-4">
                    <span>復習回数: {card.reviewCount}</span>
                    <span>難易度: {card.difficulty.toFixed(1)}</span>
                    <span className={dueStatus.color}>
                      次回復習: {dueStatus.text}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(card)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      編集
                    </button>
                    <button
                      onClick={() => handleDelete(card.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      削除
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}