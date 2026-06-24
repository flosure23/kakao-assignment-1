import Link from "next/link";
import { getTodos } from "@/app/actions";
import TodoList from "./TodoList";
import TodoFilter from "./TodoFilter";

// Server Component (Next.js 15에서는 searchParams가 Promise입니다)
export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  // [도전 미션] URL 파라미터에서 필터 및 검색어 추출
  const resolvedParams = await searchParams;
  const filter = typeof resolvedParams.filter === 'string' ? resolvedParams.filter : undefined;
  const search = typeof resolvedParams.search === 'string' ? resolvedParams.search : undefined;

  // 추출한 파라미터를 바탕으로 서버에서 알아서 걸러진 데이터를 가져옵니다.
  const todos = await getTodos(filter, search);

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">나의 할 일</h1>
      
      {/* 도전 미션: 검색 및 필터링 UI */}
      <TodoFilter />

      {/* 렌더링과 이벤트 처리는 Client Component인 TodoList에게 위임합니다. */}
      <TodoList todos={todos} />

      <Link href="/todos/new">
        <button className="w-full bg-indigo-600 text-white p-4 rounded-xl hover:bg-indigo-700 font-bold text-lg transition-colors shadow-md hover:shadow-lg">
          + 새로운 할 일 추가
        </button>
      </Link>
    </div>
  );
}
