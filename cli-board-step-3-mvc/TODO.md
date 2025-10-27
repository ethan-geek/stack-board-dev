# Step 3: MVC 패턴 - TODO

## 📚 이 단계의 목표
- MVC (Model-View-Controller) 패턴 적용
- 계층 간 명확한 책임 분리
- async/await 전환
- ID 기반 데이터 관리

---

## ✅ 작업 체크리스트

### 1. 프로젝트 구조 재구성
- [ ] src/models/ 디렉토리
- [ ] src/views/ 디렉토리
- [ ] src/controllers/ 디렉토리
- [ ] src/repositories/ 디렉토리
- [ ] src/utils/ 디렉토리

### 2. Model 계층
- [ ] **src/models/Post.ts 개선**
  - [ ] id 필드 추가 (UUID)
  - [ ] createdAt, updatedAt 필드
  - [ ] update() 메서드 개선

- [ ] **src/models/IPostRepository.ts**
  - [ ] 모든 메서드 async 전환
  - [ ] findById(id) 추가

### 3. View 계층
- [ ] **src/views/PostView.ts 작성**
  - [ ] displayWelcome()
  - [ ] displayMenu()
  - [ ] displayPost(post)
  - [ ] displayPosts(posts)
  - [ ] displayError(message)
  - [ ] displaySuccess(message)

### 4. Controller 계층
- [ ] **src/controllers/PostController.ts**
  - [ ] constructor(repository, view, inputHandler)
  - [ ] async handleAddPost()
  - [ ] async handleListPosts()
  - [ ] async handleUpdatePost()
  - [ ] async handleDeletePost()

### 5. Utils
- [ ] **src/utils/InputHandler.ts**
  - [ ] prompt() 메서드 (readline 래핑)

- [ ] **src/utils/IdGenerator.ts**
  - [ ] generateId() 함수 (crypto.randomUUID())

### 6. Repository 개선
- [ ] **src/repositories/JsonPostRepository.ts**
  - [ ] 모든 메서드 async 전환
  - [ ] findById() 구현
  - [ ] ID 기반 로직

- [ ] **src/repositories/InMemoryPostRepository.ts** (테스트용)
  - [ ] 메모리 기반 구현

### 7. 메인 파일
- [ ] **src/index.ts**
  - [ ] MVC 컴포넌트 초기화
  - [ ] 의존성 주입
  - [ ] 애플리케이션 루프

---

## 📖 학습 과제

### MVC 패턴 이해
- [ ] **Model**: 데이터와 비즈니스 로직
- [ ] **View**: 사용자 인터페이스
- [ ] **Controller**: Model과 View 중재

### 데이터 흐름
```
User Input → Controller → Model → Controller → View → User Output
```

### async/await 학습
- [ ] Promise 이해
- [ ] async 함수 선언
- [ ] await 키워드
- [ ] 에러 처리 (try-catch)

---

## 🧪 테스트 작성

- [ ] **tests/models/Post.test.ts** 업데이트
- [ ] **tests/views/PostView.test.ts**
- [ ] **tests/controllers/PostController.test.ts**
- [ ] **tests/utils/IdGenerator.test.ts**
- [ ] 통합 테스트

---

## 🎯 완료 기준

- [ ] MVC 계층 명확히 분리
- [ ] 모든 메서드 async/await
- [ ] ID 기반 CRUD 동작
- [ ] 테스트 통과

---

## 🚀 다음 단계: Clean Architecture

### Step 4 미리보기
- Domain 계층 (Entities)
- Application 계층 (Use Cases)
- Adapters 계층
- Infrastructure 계층
- 의존성 방향 규칙

---

**현재 단계**: Step 3 - MVC 패턴
**학습 시간**: 2-3일
**난이도**: ⭐⭐⭐ (중급)
**주요 개념**: MVC, async/await, 계층 분리
