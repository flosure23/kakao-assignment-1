import { useState, useEffect } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';
import TodoWeekNavigator from './components/TodoWeekNavigator';

// 날짜를 YYYY-MM-DD 포맷 문자열로 변환하는 유틸 함수
function formatDate(d) {
  return d.getFullYear() + '-' + 
         String(d.getMonth() + 1).padStart(2, '0') + '-' + 
         String(d.getDate()).padStart(2, '0');
}

function App() {
  // 상태 관리 (State)
  // 1. 함수형 초기화: 컴포넌트 마운트 시 최초 1회만 로컬스토리지에서 데이터를 불러옵니다.
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. 고유 ID 값 설정: 기존 데이터가 있으면 가장 큰 ID 값에 +1, 없으면 0부터 시작합니다.
  const [todoIdCounter, setTodoIdCounter] = useState(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todos')) || [];
    return savedTodos.length > 0 ? Math.max(...savedTodos.map(t => t.id)) + 1 : 0;
  });

  // 3. useEffect 훅: todos 상태가 변경될 때마다 무조건 로컬스토리지에 데이터를 덮어씌웁니다.
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]); // 의존성 배열에 todos를 넣어, todos가 변할 때만 실행되도록 함.
  
  const [filter, setFilter] = useState('all'); // 필터 상태 관리 ('all', 'active', 'completed')
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date())); // 현재 선택된 날짜 상태

  // 주간 뷰를 위한 '이번 주 시작일(월요일)' 상태 관리 및 로컬스토리지 연동
  const [weekStartDate, setWeekStartDate] = useState(() => {
    const saved = localStorage.getItem('weekStartDate');
    if (saved) return saved;
    const now = new Date();
    const day = now.getDay() || 7; // 일요일은 0이므로 계산 편의상 7로 취급
    now.setDate(now.getDate() - day + 1); // 현재 요일만큼 빼서 월요일 날짜로 맞춤
    return formatDate(now);
  });

  useEffect(() => {
    localStorage.setItem('weekStartDate', weekStartDate);
  }, [weekStartDate]);

  // [Create] 할 일 추가 (현재 선택된 날짜 정보 포함)
  const addTodo = (text) => {
    const newTodo = {
      id: todoIdCounter,
      text,
      isCompleted: false,
      date: selectedDate, // 생성 당시의 화면에 띄워진 날짜 저장
    };
    // 불변성을 지키기 위해 기존 배열을 복사하고 새 요소를 추가
    setTodos([...todos, newTodo]);
    setTodoIdCounter((prev) => prev + 1);
  };

  // [Update] 완료 상태 토글
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) => 
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  // [Update] 내용 수정
  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) => 
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  // [Delete] 할 일 삭제
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // 현재 날짜와 필터 상태에 따라 화면에 보여줄 목록 걸러내기 (파생 상태)
  const filteredTodos = todos.filter((todo) => {
    // 1차 필터: 날짜가 선택된 날짜와 일치하는가?
    if (todo.date !== selectedDate) return false;
    
    // 2차 필터: 상태 탭 필터링
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true; // 'all'인 경우 모두 유지
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-8">
        <header className="flex flex-col items-center mb-6 w-full">
          <h1 className="text-[26px] font-bold text-gray-900 mb-6">My Todo</h1>
          
          {/* 주간 뷰 네비게이션 컴포넌트 (todos를 넘겨주어 날짜별 개수를 표시하도록 함) */}
          <TodoWeekNavigator 
            weekStartDate={weekStartDate} 
            onWeekChange={setWeekStartDate}
            selectedDate={selectedDate} 
            onDateSelect={setSelectedDate}
            todos={todos}
          />
        </header>
        
        <main>
          {/* 새로 추가된 필터 컴포넌트 */}
          <TodoFilter filter={filter} onFilterChange={setFilter} />

          {/* props로 함수들을 하위 컴포넌트로 전달 */}
          <TodoInput onAdd={addTodo} />
          
          {/* 전체 배열(todos) 대신 필터링된 배열(filteredTodos)을 전달 */}
          <TodoList 
            todos={filteredTodos} 
            onToggle={toggleComplete} 
            onDelete={deleteTodo} 
            onEdit={editTodo} 
          />
        </main>
      </div>
    </div>
  )
}

export default App
