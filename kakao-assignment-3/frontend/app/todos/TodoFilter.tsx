"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

function FilterControls() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const currentFilter = searchParams.get("filter") || "all";
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");

  const updateQueryParams = (newFilter: string, newSearch: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    // 필터 파라미터 조작
    if (newFilter && newFilter !== "all") {
      params.set("filter", newFilter);
    } else {
      params.delete("filter");
    }
    
    // 검색어 파라미터 조작
    if (newSearch) {
      params.set("search", newSearch);
    } else {
      params.delete("search");
    }
    
    router.push(`/todos?${params.toString()}`);
  };

  const handleFilterChange = (filter: string) => {
    updateQueryParams(filter, searchTerm);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateQueryParams(currentFilter, searchTerm);
  };

  return (
    <div className="mb-8 space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
      {/* 검색창 */}
      <form onSubmit={handleSearch} className="flex space-x-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="할 일 검색..."
          className="flex-1 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button type="submit" className="p-3 px-5 bg-indigo-100 text-indigo-700 font-bold rounded-lg hover:bg-indigo-200 transition-colors">
          검색
        </button>
      </form>
      
      {/* 상태 필터 탭 */}
      <div className="flex space-x-2">
        {(["all", "active", "completed"] as const).map((filterType) => (
          <button
            key={filterType}
            onClick={() => handleFilterChange(filterType)}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors shadow-sm ${
              currentFilter === filterType 
                ? "bg-indigo-600 text-white" 
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {filterType === "all" ? "전체보기" : filterType === "active" ? "진행 중" : "완료됨"}
          </button>
        ))}
      </div>
    </div>
  );
}

// useSearchParams를 사용하는 컴포넌트는 반드시 Suspense로 감싸주어야 합니다. (과제 가이드 트러블슈팅 참고)
export default function TodoFilter() {
  return (
    <Suspense fallback={<div className="h-32 bg-gray-100 animate-pulse rounded-xl mb-8"></div>}>
      <FilterControls />
    </Suspense>
  );
}
