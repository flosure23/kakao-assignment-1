import { useState } from 'react';

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // 폼 제출 시 새로고침 방지
    if (text.trim() === '') {
      alert('할 일을 입력해주세요!');
      return;
    }
    onAdd(text.trim());
    setText(''); // 입력창 초기화
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="새로운 할 일을 입력하세요..."
        className="flex-1 p-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#672be0] transition-colors"
      />
      <button 
        type="submit"
        className="px-5 bg-[#672be0] text-white text-[15px] font-semibold rounded-lg hover:bg-[#551cc4] transition-colors cursor-pointer"
      >
        추가
      </button>
    </form>
  );
}
