import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  // 데이터가 없을 때의 빈 상태 처리
  if (todos.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400 text-[15px]">
        할 일이 없습니다. 새로운 할 일을 추가해보세요!
      </div>
    );
  }

  return (
    <ul className="list-none p-0 m-0">
      {todos.map(todo => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onToggle={onToggle} 
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
