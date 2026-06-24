"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";

// Next.js 15에서는 params가 Promise 형태이므로 React의 `use` 함수로 언래핑해야 합니다.
export default function EditTodoPage({ params }: { params: Promise<{ todoId: string }> }) {
  const { todoId } = use(params);
  const [text, setText] = useState(""); // 사용자가 입력할 새로운 텍스트
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // [5단계 연동 완료] 수정 API(PUT) 호출
    const res = await fetch(`/api/todos/${todoId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (res.ok) {
      router.push("/todos");
      router.refresh();
    }
  };

  const handleDelete = async () => {
    if (!confirm("정말 삭제하시겠습니까?")) return;

    // [5단계 연동 완료] 삭제 API(DELETE) 호출
    const res = await fetch(`/api/todos/${todoId}`, {
      method: "DELETE"
    });

    if (res.ok) {
      router.push("/todos");
      router.refresh();
    }
  }

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">할 일 수정</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <input 
          type="text" 
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 text-lg"
          required
        />
        
        <div className="flex space-x-3">
          <button 
            type="button" 
            onClick={handleDelete} 
            className="flex-1 p-4 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors"
          >
            삭제
          </button>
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
            저장
          </button>
        </div>
      </form>
    </div>
  );
}
