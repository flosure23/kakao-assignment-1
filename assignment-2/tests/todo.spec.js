import { test, expect } from '@playwright/test';

test.describe('Todo App E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // 페이지가 뜨는 걸 감상할 수 있도록 1초 대기
    await page.waitForTimeout(1000); 
  });

  test('할 일을 추가하고 목록에 표시되는지 확인한다', async ({ page }) => {
    // 1. 입력창에 텍스트 입력
    await page.fill('input[placeholder="새로운 할 일을 입력하세요..."]', 'Playwright 테스트 해보기');
    
    // 텍스트를 다 쓴 걸 볼 수 있도록 1초 대기
    await page.waitForTimeout(1000);
    
    // 2. 추가 버튼 클릭
    await page.click('button:text("추가")');
    
    // 목록에 뜨는 걸 감상할 수 있도록 1.5초 대기
    await page.waitForTimeout(1500);
    
    // 3. 검증
    const todoItem = page.locator('li').filter({ hasText: 'Playwright 테스트 해보기' });
    await expect(todoItem).toBeVisible();
  });

  test('할 일을 완료 처리하면 취소선이 생기는지 확인한다', async ({ page }) => {
    await page.fill('input[placeholder="새로운 할 일을 입력하세요..."]', '완료 처리 테스트');
    await page.waitForTimeout(1000);
    
    await page.click('button:text("추가")');
    await page.waitForTimeout(1000);

    const todoItem = page.locator('li').filter({ hasText: '완료 처리 테스트' });
    
    // 완료 버튼 누르기 전, 1초간 뜸 들이기
    await page.waitForTimeout(1000);
    
    await todoItem.locator('button:text("완료")').click();

    // 완료가 취소로 바뀌고 취소선이 그어진 상태를 구경하도록 2.5초 대기
    await page.waitForTimeout(2500);

    // 검증
    await expect(todoItem.locator('button:text("취소")')).toBeVisible();
    await expect(todoItem.locator('span.line-through')).toBeVisible();
  });
});
