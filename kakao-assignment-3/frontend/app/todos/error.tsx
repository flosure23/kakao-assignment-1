"use client"; // Error 컴포넌트는 반드시 Client Component여야 합니다.

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  useEffect(() => {
    console.error("페이지 에러 발생:", error);
  }, [error]);

  return (
    <div className="max-w-lg mx-auto mt-10 p-8 bg-red-50 border border-red-100 rounded-xl text-center shadow-sm">
      <div className="text-4xl mb-4">🚨</div>
      <h2 className="text-2xl font-bold text-red-700 mb-2">앗, 문제가 발생했습니다!</h2>
      <p className="text-red-500 mb-8">데이터를 불러오거나 처리하는 중 오류가 발생했습니다.</p>
      <button 
        onClick={() => reset()}
        className="px-6 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors shadow-md"
      >
        다시 시도하기
      </button>
    </div>
  );
}
