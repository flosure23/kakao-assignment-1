import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests', // 테스트 파일이 위치할 폴더
  fullyParallel: true, // 병렬 테스트 실행
  reporter: 'html', // 테스트 결과를 HTML 리포트로 제공
  use: {
    baseURL: 'http://localhost:5173', // 로컬 개발 서버 주소
    trace: 'on-first-retry', // 실패 시에만 트레이스 기록
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }, // 크롬 브라우저 환경에서 테스트
    },
  ],
  // 테스트 실행 전에 로컬 서버를 자동으로 띄워주는 설정
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
});
