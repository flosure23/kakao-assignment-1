import os
from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Boolean
from sqlalchemy.orm import sessionmaker, Session, declarative_base
from pydantic import BaseModel
from typing import List, Optional

# 환경변수 로드
load_dotenv(".env.local")

# DB 설정 (환경변수에서 읽어옴, 없으면 기본값)
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todos.db")
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# ----------------- DB 모델 (SQLAlchemy) -----------------
# 실제 데이터베이스 테이블의 구조를 정의합니다.
class TodoItem(Base):
    __tablename__ = "todos"
    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, index=True)
    isCompleted = Column(Boolean, default=False)
    date = Column(String, index=True)

# ----------------- Pydantic 스키마 -----------------
# 프론트엔드와 주고받을 데이터(JSON)의 형태를 검증합니다.
class TodoCreate(BaseModel):
    text: str
    date: str

class TodoUpdate(BaseModel):
    text: Optional[str] = None
    isCompleted: Optional[bool] = None

class TodoResponse(BaseModel):
    id: int
    text: str
    isCompleted: bool
    date: str

    class Config:
        from_attributes = True

# 테이블 생성 (프로젝트 시작 시 DB 파일이 없으면 자동으로 만들어집니다)
Base.metadata.create_all(bind=engine)

# FastAPI 앱 생성
app = FastAPI(title="Todo API")

# CORS 미들웨어 설정 (Next.js 프론트엔드의 접근 허용)
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB 세션 의존성 주입 함수
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ----------------- API 엔드포인트 -----------------

@app.get("/todos", response_model=List[TodoResponse])
def get_todos(
    filter: Optional[str] = None, 
    search: Optional[str] = None, 
    db: Session = Depends(get_db)
):
    """전체 Todo 목록 조회 (상태 필터 및 검색 지원)"""
    query = db.query(TodoItem)
    
    if filter == "active":
        query = query.filter(TodoItem.isCompleted == False)
    elif filter == "completed":
        query = query.filter(TodoItem.isCompleted == True)
        
    if search:
        query = query.filter(TodoItem.text.contains(search))
        
    return query.all()

@app.post("/todos", response_model=TodoResponse)
def create_todo(todo: TodoCreate, db: Session = Depends(get_db)):
    """새로운 Todo 생성"""
    db_todo = TodoItem(text=todo.text, date=todo.date, isCompleted=False)
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo) # DB에 생성된 id값을 가져옴
    return db_todo

@app.put("/todos/{todo_id}", response_model=TodoResponse)
def update_todo(todo_id: int, todo_update: TodoUpdate, db: Session = Depends(get_db)):
    """기존 Todo 내용 또는 완료 상태 수정"""
    db_todo = db.query(TodoItem).filter(TodoItem.id == todo_id).first()
    if not db_todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    # 전달받은 필드만 선별해서 업데이트
    if todo_update.text is not None:
        db_todo.text = todo_update.text
    if todo_update.isCompleted is not None:
        db_todo.isCompleted = todo_update.isCompleted
        
    db.commit()
    db.refresh(db_todo)
    return db_todo

@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    """특정 Todo 삭제"""
    db_todo = db.query(TodoItem).filter(TodoItem.id == todo_id).first()
    if not db_todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    db.delete(db_todo)
    db.commit()
    return {"ok": True}
