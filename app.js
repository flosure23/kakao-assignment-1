// HTML에서 요소 가져오기
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const dateDisplay = document.getElementById('current-date');
const prevDateBtn = document.getElementById('prev-date-btn');
const nextDateBtn = document.getElementById('next-date-btn');

// Todo 데이터를 관리할 배열 (새로고침 시 로컬스토리지에서 복원)
let todos = JSON.parse(localStorage.getItem('todos')) || [];
// 각 Todo를 구분할 고유 ID 값 (기존 데이터가 있다면 가장 큰 id + 1, 없다면 0)
let todoIdCounter = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 0;
// 현재 선택된 필터 상태 ('all', 'active', 'completed')
let currentFilter = 'all';

// 날짜 관리용 상태
let currentDateObj = new Date();
let selectedDate = formatDate(currentDateObj);

// 날짜 포맷 함수 (YYYY-MM-DD 문자열로 변환)
function formatDate(dateObj) {
    return dateObj.getFullYear() + '-' + 
           String(dateObj.getMonth() + 1).padStart(2, '0') + '-' + 
           String(dateObj.getDate()).padStart(2, '0');
}

// 화면 상단 날짜 텍스트 업데이트
function updateDateDisplay() {
    dateDisplay.textContent = `${currentDateObj.getFullYear()}년 ${currentDateObj.getMonth() + 1}월 ${currentDateObj.getDate()}일`;
}

// 최초 1회 오늘 날짜 표시
updateDateDisplay();

// 새로고침 시 저장된 데이터를 화면에 그리기
renderTodos();

/**
 * [Storage] 데이터를 로컬스토리지에 저장하는 함수
 */
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

/**
 * [Create] Todo 항목 추가 함수
 */
function addTodo() {
    const text = todoInput.value.trim();

    // 입력값이 비어있는 경우 안내 메시지 표시 후 함수 종료
    if (text === '') {
        alert('할 일을 입력해주세요!');
        return;
    }

    // 새로운 Todo 객체 생성 (날짜 정보 포함)
    const newTodo = {
        id: todoIdCounter++,
        text: text,
        isCompleted: false,
        date: selectedDate
    };

    // 배열에 추가 후 데이터 저장 및 화면 다시 그리기
    todos.push(newTodo);
    saveTodos();
    renderTodos();
    
    // 입력창 내용 비우고 포커스 맞추기
    todoInput.value = '';
    todoInput.focus();
}

/**
 * [Update] Todo 완료 상태 토글 함수
 * @param {number} id - 상태를 변경할 Todo의 ID
 */
function toggleComplete(id) {
    // 해당 id를 가진 요소의 isCompleted 값을 반대로 변경
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, isCompleted: !todo.isCompleted };
        }
        return todo;
    });
    saveTodos();
    renderTodos();
}

/**
 * [Update] Todo 항목 수정 함수
 * @param {number} id - 수정할 Todo의 ID
 */
function editTodo(id) {
    // 수정할 대상을 찾기
    const todoToEdit = todos.find(todo => todo.id === id);
    if (!todoToEdit) return;

    // 프롬프트 창을 띄워 사용자에게 새로운 텍스트 입력받기
    const newText = prompt('할 일을 수정하세요:', todoToEdit.text);
    
    // 사용자가 취소를 누르지 않았고, 빈 칸이 아니면 수정 반영
    if (newText !== null && newText.trim() !== '') {
        todos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, text: newText.trim() };
            }
            return todo;
        });
        saveTodos();
        renderTodos();
    } else if (newText !== null && newText.trim() === '') {
        alert('수정할 내용을 입력해주세요!');
    }
}

/**
 * [Delete] Todo 항목 삭제 함수
 * @param {number} id - 삭제할 Todo의 ID
 */
function deleteTodo(id) {
    // 해당 id를 제외한 나머지 항목들로만 새로운 배열 만들기
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

/**
 * [Read] 화면에 Todo 목록을 렌더링하는 함수
 */
function renderTodos() {
    // 기존에 있던 HTML 목록 비우기
    todoList.innerHTML = '';

    // 현재 선택된 날짜 및 필터 상태에 따라 보여줄 목록 걸러내기
    const filteredTodos = todos.filter(todo => {
        // 날짜가 다르면 걸러내기
        if (todo.date !== selectedDate) return false;
        
        // 상태 필터링
        if (currentFilter === 'active') return !todo.isCompleted;
        if (currentFilter === 'completed') return todo.isCompleted;
        return true; // 'all'인 경우 모두 반환
    });

    // 필터링된 배열을 순회하며 요소를 생성하여 추가
    filteredTodos.forEach(todo => {
        // li 태그 생성 및 완료 여부에 따른 클래스 부여
        const li = document.createElement('li');
        li.className = `todo-item ${todo.isCompleted ? 'completed' : ''}`;

        // 텍스트를 감싸는 영역
        const contentDiv = document.createElement('div');
        contentDiv.className = 'todo-content';
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text;
        contentDiv.appendChild(textSpan);

        // 버튼들을 감싸는 영역
        const btnGroup = document.createElement('div');
        btnGroup.className = 'button-group';

        // 완료 버튼
        const completeBtn = document.createElement('button');
        completeBtn.className = 'action-btn complete-btn';
        completeBtn.textContent = todo.isCompleted ? '취소' : '완료';
        completeBtn.addEventListener('click', () => toggleComplete(todo.id));

        // 수정 버튼
        const editBtn = document.createElement('button');
        editBtn.className = 'action-btn edit-btn';
        editBtn.textContent = '수정';
        editBtn.addEventListener('click', () => editTodo(todo.id));

        // 삭제 버튼
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'action-btn delete-btn';
        deleteBtn.textContent = '삭제';
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

        // 생성한 버튼들을 그룹에 추가
        btnGroup.appendChild(completeBtn);
        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(deleteBtn);

        // 최종적으로 li 태그 안에 텍스트와 버튼 영역 추가
        li.appendChild(contentDiv);
        li.appendChild(btnGroup);

        // 화면의 ul 태그에 li 태그 추가
        todoList.appendChild(li);
    });
}

// 이벤트 리스너 등록
// 1. 추가 버튼 클릭 시
addBtn.addEventListener('click', addTodo);

// 2. 입력창에서 Enter 키 입력 시
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 3. 필터 버튼 클릭 이벤트
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 모든 버튼에서 active 클래스 제거
        filterBtns.forEach(b => b.classList.remove('active'));
        // 클릭된 버튼에 active 클래스 추가
        btn.classList.add('active');
        
        // 현재 필터 상태 업데이트 후 다시 렌더링
        currentFilter = btn.getAttribute('data-filter');
        renderTodos();
    });
});

// 4. 날짜 이전 버튼 클릭
prevDateBtn.addEventListener('click', () => {
    currentDateObj.setDate(currentDateObj.getDate() - 1);
    selectedDate = formatDate(currentDateObj);
    updateDateDisplay();
    renderTodos();
});

// 5. 날짜 다음 버튼 클릭
nextDateBtn.addEventListener('click', () => {
    currentDateObj.setDate(currentDateObj.getDate() + 1);
    selectedDate = formatDate(currentDateObj);
    updateDateDisplay();
    renderTodos();
});
