import { useState } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  // 인라인 수정을 위한 상태 관리
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEditSubmit = () => {
    if (editText.trim() === '') {
      alert('수정할 내용을 입력해주세요!');
      return;
    }
    onEdit(todo.id, editText.trim());
    setIsEditing(false); // 수정 모드 종료
  };

  const handleEditCancel = () => {
    setEditText(todo.text); // 수정한 내용 원상복구
    setIsEditing(false);
  };

  return (
    <li className={`flex items-center justify-between p-4 mb-2.5 rounded-lg transition-colors ${
      todo.isCompleted ? 'bg-gray-50' : 'bg-gray-50 hover:bg-gray-100'
    }`}>
      {/* 수정 모드일 때 보여질 UI */}
      {isEditing ? (
        <div className="flex flex-1 gap-2 mr-2">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 p-2 border border-[#672be0] rounded text-[15px] focus:outline-none"
            autoFocus
          />
          <button onClick={handleEditSubmit} className="px-3 py-1.5 bg-[#672be0] text-white text-[13px] rounded cursor-pointer">저장</button>
          <button onClick={handleEditCancel} className="px-3 py-1.5 bg-gray-300 text-gray-700 text-[13px] rounded cursor-pointer">취소</button>
        </div>
      ) : (
        /* 일반 모드일 때 보여질 UI */
        <>
          <div className="flex-1 flex items-center break-all mr-4">
            <span className={`text-[15px] ${todo.isCompleted ? 'line-through text-gray-400' : 'text-gray-800'}`}>
              {todo.text}
            </span>
          </div>
          <div className="flex gap-1.5 shrink-0">
            <button 
              onClick={() => onToggle(todo.id)}
              className="px-3 py-1.5 text-[13px] bg-gray-200 text-gray-600 rounded hover:bg-green-500 hover:text-white transition-colors cursor-pointer"
            >
              {todo.isCompleted ? '취소' : '완료'}
            </button>
            <button 
              onClick={() => setIsEditing(true)}
              className="px-3 py-1.5 text-[13px] bg-gray-200 text-gray-600 rounded hover:bg-[#672be0] hover:text-white transition-colors cursor-pointer"
            >
              수정
            </button>
            <button 
              onClick={() => onDelete(todo.id)}
              className="px-3 py-1.5 text-[13px] bg-gray-200 text-gray-600 rounded hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
            >
              삭제
            </button>
          </div>
        </>
      )}
    </li>
  );
}
