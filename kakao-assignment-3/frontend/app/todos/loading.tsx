export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center h-64 space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600"></div>
      <p className="text-gray-500 font-medium">데이터를 불러오는 중입니다...</p>
    </div>
  );
}
