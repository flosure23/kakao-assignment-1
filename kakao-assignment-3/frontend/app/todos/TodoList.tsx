"use client"; // 상태 토글(체크박스 클릭)은 사용자와 상호작용해야 하므로 클라이언트 컴포넌트여야 합니다.

import Link from "next/link";
import { useRouter } from "next/navigation";

// 서버에서 받아온 Todo 타입을 임시로 정의합니다.
type Todo = {
  id: number;
  text: string;
  isCompleted: boolean;
  date: string;
};

export default function TodoList({ todos }: { todos: Todo[] }) {
  const router = useRouter();

  const handleToggle = async (id: number, currentStatus: boolean) => {
    // 5단계 연동: Client -> route.ts -> FastAPI (PUT)
    await fetch(`/api/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isCompleted: !currentStatus })
    });
    
    // 데이터 변경 후 Server Component(상위 페이지)를 새로고침하여 최신 데이터를 받아옵니다.
    router.refresh();
  };

  return (
    <ul className="space-y-3 mb-8">
      {todos.map(todo => (
        <li key={todo.id} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
          <div className="flex items-center space-x-4">
            <input 
              type="checkbox" 
              checked={todo.isCompleted} 
              onChange={() => handleToggle(todo.id, todo.isCompleted)}
              className="w-6 h-6 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 cursor-pointer"
            />
            <span className={`text-lg ${todo.isCompleted ? "line-through text-gray-400" : "text-gray-700"}`}>
              {todo.text}
            </span>
          </div>
          <div className="space-x-2">
            <Link href={`/todos/${todo.id}`}>
              <button className="text-sm font-medium px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors">
                수정
              </button>
            </Link>
          </div>
        </li>
      ))}
      
      {todos.length === 0 && (
        <div className="text-center p-8 text-gray-500">
          아직 할 일이 없습니다!
        </div>
      )}
    </ul>
  );
}
