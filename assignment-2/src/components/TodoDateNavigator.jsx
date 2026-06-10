export default function TodoDateNavigator({ selectedDate, onDateChange }) {
  // YYYY-MM-DD 포맷의 문자열을 Date 객체로 변환하여 표시용 텍스트 만들기
  const dateObj = new Date(selectedDate);
  const displayDate = `${dateObj.getFullYear()}년 ${dateObj.getMonth() + 1}월 ${dateObj.getDate()}일`;

  const handlePrevDay = () => {
    const prevDate = new Date(dateObj);
    prevDate.setDate(prevDate.getDate() - 1); // 하루 빼기
    onDateChange(formatDate(prevDate));
  };

  const handleNextDay = () => {
    const nextDate = new Date(dateObj);
    nextDate.setDate(nextDate.getDate() + 1); // 하루 더하기
    onDateChange(formatDate(nextDate));
  };

  // 날짜를 YYYY-MM-DD 포맷 문자열로 변환하는 유틸 함수
  function formatDate(d) {
    return d.getFullYear() + '-' + 
           String(d.getMonth() + 1).padStart(2, '0') + '-' + 
           String(d.getDate()).padStart(2, '0');
  }

  return (
    <div className="flex items-center justify-center gap-4 w-full mt-2">
      <button 
        onClick={handlePrevDay}
        className="p-2 text-gray-500 hover:bg-gray-100 hover:text-[#672be0] rounded-full transition-colors cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
      <h2 className="text-lg font-bold text-gray-800 min-w-[140px] text-center tracking-wide">
        {displayDate}
      </h2>
      <button 
        onClick={handleNextDay}
        className="p-2 text-gray-500 hover:bg-gray-100 hover:text-[#672be0] rounded-full transition-colors cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}
