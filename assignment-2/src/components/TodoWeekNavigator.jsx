export default function TodoWeekNavigator({ weekStartDate, onWeekChange, selectedDate, onDateSelect, todos }) {
  const startDateObj = new Date(weekStartDate);
  
  // 이전 주로 이동 (7일 빼기)
  const handlePrevWeek = () => {
    const newDate = new Date(startDateObj);
    newDate.setDate(newDate.getDate() - 7);
    onWeekChange(formatDate(newDate));
  };

  // 다음 주로 이동 (7일 더하기)
  const handleNextWeek = () => {
    const newDate = new Date(startDateObj);
    newDate.setDate(newDate.getDate() + 7);
    onWeekChange(formatDate(newDate));
  };

  // 날짜 포맷팅 헬퍼 함수
  function formatDate(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  const daysOfWeek = ['월', '화', '수', '목', '금', '토', '일'];
  const weekDays = [];
  const todayStr = formatDate(new Date());

  // 월요일부터 시작하여 7일치 데이터 배열 생성
  for (let i = 0; i < 7; i++) {
    const d = new Date(startDateObj);
    d.setDate(d.getDate() + i);
    const dateStr = formatDate(d);
    
    // 해당 날짜에 해당하는 Todo 개수 구하기
    const count = todos.filter(t => t.date === dateStr).length;
    
    weekDays.push({
      dateStr,
      dayNum: d.getDate(),
      dayName: daysOfWeek[i],
      count,
      isToday: dateStr === todayStr,
      isSelected: dateStr === selectedDate
    });
  }

  return (
    <div className="w-full mb-2">
      {/* 주간 이동 헤더 */}
      <div className="flex items-center justify-between mb-4 px-2">
        <button onClick={handlePrevWeek} className="p-2 text-sm text-gray-500 hover:bg-gray-100 rounded-full font-semibold cursor-pointer transition-colors">
           &lt; 이전 주
        </button>
        <h2 className="text-lg font-bold text-gray-800">
          {startDateObj.getFullYear()}년 {startDateObj.getMonth() + 1}월
        </h2>
        <button onClick={handleNextWeek} className="p-2 text-sm text-gray-500 hover:bg-gray-100 rounded-full font-semibold cursor-pointer transition-colors">
           다음 주 &gt;
        </button>
      </div>
      
      {/* 7일 표시 영역 */}
      <div className="flex justify-between gap-1.5">
        {weekDays.map(day => (
          <div 
            key={day.dateStr}
            onClick={() => onDateSelect(day.dateStr)}
            className={`flex flex-col items-center p-2 rounded-xl cursor-pointer transition-all flex-1 ${
              day.isSelected 
                ? 'bg-[#672be0] text-white shadow-md' 
                : 'bg-gray-50 text-gray-700 hover:bg-gray-200'
            } ${day.isToday && !day.isSelected ? 'ring-2 ring-inset ring-[#672be0]' : ''}`}
          >
            <span className="text-xs mb-1 font-medium opacity-80">{day.dayName}</span>
            <span className={`text-lg font-bold mb-1 ${day.isSelected ? 'text-white' : 'text-gray-900'}`}>
              {day.dayNum}
            </span>
            {/* 할 일 개수 뱃지 */}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full min-w-[20px] text-center font-bold ${
              day.isSelected ? 'bg-white/30 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {day.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
