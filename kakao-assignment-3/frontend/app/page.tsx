import { redirect } from 'next/navigation';

export default function Home() {
  // 사용자가 메인 주소(/)로 접속하면 자동으로 /todos 로 이동시킵니다.
  redirect('/todos');
}
