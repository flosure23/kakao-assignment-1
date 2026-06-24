"use server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000";

// Server Component에서 직접 호출하여 데이터를 가져옵니다.
export async function getTodos(filter?: string, search?: string) {
  const url = new URL(`${BACKEND_URL}/todos`);
  if (filter) url.searchParams.append("filter", filter);
  if (search) url.searchParams.append("search", search);

  const res = await fetch(url.toString(), { cache: 'no-store' });
  
  if (!res.ok) {
    throw new Error("할 일 목록을 불러오는 데 실패했습니다.");
  }
  
  return res.json();
}
