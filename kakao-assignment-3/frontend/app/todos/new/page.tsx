"use client"; // Client Component: 사용자 입력(onChange, onSubmit)을 처리하기 위해 필수입니다.

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewTodoPage() {
  const [text, setText] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // [5단계 연동 완료] API Route(/api/todos)로 데이터를 보냅니다.
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        text, 
        date: new Date().toISOString().split('T')[0] // 오늘 날짜 저장
      }),
    });

    if (res.ok) {
      router.push("/todos"); // 목록으로 돌아가기
      router.refresh(); // 최신 데이터를 불러오기 위해 새로고침 트리거
    } else {
      alert("할 일 추가에 실패했습니다.");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">새 할 일 추가</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input 
            type="text" 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="무엇을 해야 하나요?"
            className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 text-lg"
            required
            autoFocus
          />
        </div>
        
        <div className="flex space-x-3">
          <button 
            type="button" 
            onClick={() => router.back()} 
            className="flex-1 p-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
          >
            취소
          </button>
          <button 
            type="submit" 
            className="flex-1 p-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-md"
          >
            추가하기
          </button>
        </div>
      </form>
    </div>
  );
}
