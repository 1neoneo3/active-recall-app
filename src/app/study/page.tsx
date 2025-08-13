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

export default function StudyPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [studyStats, setStudyStats] = useState({
    reviewed: 0,
    remaining: 0,
  });

  useEffect(() => {
    loadCards();
  }, []);

  const loadCards = () => {
    const savedCards = localStorage.getItem("activeRecallCards");
    if (savedCards) {
      const allCards: Card[] = JSON.parse(savedCards);
      const dueCards = allCards.filter(
        card => new Date(card.nextReviewDate) <= new Date()
      );
      setCards(dueCards);
      setStudyStats({
        reviewed: 0,
        remaining: dueCards.length,
      });
      if (dueCards.length > 0) {
        setCurrentCard(dueCards[0]);
      }
    }
  };

  const handleAnswer = (difficulty: "easy" | "medium" | "hard") => {
    if (!currentCard) return;

    const newDifficulty = calculateNewDifficulty(currentCard.difficulty, difficulty);
    const nextReviewDate = calculateNextReviewDate(newDifficulty);
    
    const updatedCard: Card = {
      ...currentCard,
      difficulty: newDifficulty,
      nextReviewDate,
      reviewCount: currentCard.reviewCount + 1,
    };

    // Update card in localStorage
    const savedCards = localStorage.getItem("activeRecallCards");
    if (savedCards) {
      const allCards: Card[] = JSON.parse(savedCards);
      const updatedCards = allCards.map(card => 
        card.id === currentCard.id ? updatedCard : card
      );
      localStorage.setItem("activeRecallCards", JSON.stringify(updatedCards));
    }

    // Move to next card
    const remainingCards = cards.filter(card => card.id !== currentCard.id);
    setCards(remainingCards);
    setShowAnswer(false);
    setStudyStats(prev => ({
      reviewed: prev.reviewed + 1,
      remaining: prev.remaining - 1,
    }));

    if (remainingCards.length > 0) {
      setCurrentCard(remainingCards[0]);
    } else {
      setCurrentCard(null);
    }
  };

  const calculateNewDifficulty = (currentDifficulty: number, answerDifficulty: "easy" | "medium" | "hard"): number => {
    const adjustments = {
      easy: 0.1,
      medium: 0,
      hard: -0.2,
    };
    return Math.max(1.3, Math.min(2.5, currentDifficulty + adjustments[answerDifficulty]));
  };

  const calculateNextReviewDate = (difficulty: number): Date => {
    const intervals = {
      1.3: 1, // 1 day
      1.7: 3, // 3 days
      2.0: 7, // 1 week
      2.5: 14, // 2 weeks
    };
    
    let daysUntilNext = intervals[1.3];
    if (difficulty >= 2.5) daysUntilNext = intervals[2.5];
    else if (difficulty >= 2.0) daysUntilNext = intervals[2.0];
    else if (difficulty >= 1.7) daysUntilNext = intervals[1.7];

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + daysUntilNext);
    return nextDate;
  };

  if (cards.length === 0 && !currentCard) {
    return (
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold mb-4">学習完了！</h2>
        <p className="text-gray-600 mb-6">
          今日復習するカードはありません。
        </p>
        <a
          href="/cards"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          新しいカードを追加する
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">学習セッション</h2>
          <div className="text-sm text-gray-600">
            復習済み: {studyStats.reviewed} | 残り: {studyStats.remaining}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ 
              width: `${studyStats.reviewed + studyStats.remaining > 0 ? (studyStats.reviewed / (studyStats.reviewed + studyStats.remaining)) * 100 : 0}%` 
            }}
          ></div>
        </div>
      </div>

      {currentCard && (
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">問題</h3>
              <div className="text-xl p-6 bg-gray-50 rounded-lg min-h-24 flex items-center justify-center">
                {currentCard.front}
              </div>
            </div>

            {showAnswer && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4">答え</h3>
                <div className="text-xl p-6 bg-green-50 rounded-lg min-h-24 flex items-center justify-center">
                  {currentCard.back}
                </div>
              </div>
            )}

            {!showAnswer ? (
              <button
                onClick={() => setShowAnswer(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 text-lg"
              >
                答えを表示
              </button>
            ) : (
              <div className="space-y-4">
                <p className="text-gray-600 mb-4">この問題の難易度はどうでしたか？</p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => handleAnswer("easy")}
                    className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600"
                  >
                    簡単 (2週間後)
                  </button>
                  <button
                    onClick={() => handleAnswer("medium")}
                    className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600"
                  >
                    普通 (1週間後)
                  </button>
                  <button
                    onClick={() => handleAnswer("hard")}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
                  >
                    難しい (1日後)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}