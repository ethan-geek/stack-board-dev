# Step 4: Clean Architecture - TODO

## 📚 이 단계의 목표
- Clean Architecture 적용
- 의존성 방향 규칙 준수 (내부 → 외부)
- Use Case 중심 설계
- 계층 간 완전한 분리

---

## ✅ 작업 체크리스트

### 1. 프로젝트 구조 재구성
- [ ] src/domain/ (엔티티 계층 - 최내부)
- [ ] src/application/ (응용 계층 - Use Cases)
- [ ] src/adapters/ (어댑터 계층)
- [ ] src/infrastructure/ (외부 계층)

### 2. Domain 계층 (최내부)
- [ ] **src/domain/entities/Post.ts**
  - [ ] private constructor
  - [ ] static create() 팩토리 메서드
  - [ ] static reconstitute() 메서드
  - [ ] update() 메서드
  - [ ] validate() private 메서드
  - [ ] 불변성 보장

### 3. Application 계층 (Use Cases)
- [ ] **src/application/interfaces/IPostRepository.ts**
  - [ ] 인터페이스 정의만

- [ ] **Use Cases 작성**
  - [ ] CreatePostUseCase.ts
    - [ ] Request/Response 인터페이스
    - [ ] execute() 메서드
    - [ ] 비즈니스 규칙 구현
  - [ ] GetAllPostsUseCase.ts
  - [ ] UpdatePostUseCase.ts
  - [ ] DeletePostUseCase.ts

### 4. Adapters 계층

#### Controllers
- [ ] **src/adapters/controllers/PostController.ts**
  - [ ] Use Case 의존성
  - [ ] Presenter 의존성
  - [ ] createPost(), getAllPosts(), updatePost(), deletePost()

#### Presenters
- [ ] **src/adapters/presenters/IPostPresenter.ts**
  - [ ] 인터페이스 정의

- [ ] **src/adapters/presenters/CLIPostPresenter.ts**
  - [ ] presentCreatePost()
  - [ ] presentAllPosts()
  - [ ] presentUpdatePost()
  - [ ] presentDeletePost()

#### Gateways
- [ ] **src/adapters/gateways/JsonPostRepository.ts**
  - [ ] IPostRepository 구현
  - [ ] 모든 CRUD 메서드

### 5. Infrastructure 계층

#### CLI Application
- [ ] **src/infrastructure/cli/CLIApplication.ts**
  - [ ] start() 메서드
  - [ ] 명령어 라우팅

- [ ] **src/infrastructure/cli/IInputHandler.ts**
- [ ] **src/infrastructure/cli/ReadlineInputHandler.ts**

#### DI Container
- [ ] **src/infrastructure/di/Container.ts**
  - [ ] createApplication() 정적 메서드
  - [ ] 모든 의존성 생성 및 주입

### 6. 메인 파일
- [ ] **src/index.ts**
  - [ ] Container 사용
  - [ ] 애플리케이션 시작
  - [ ] 에러 처리

---

## 📖 학습 과제

### Clean Architecture 핵심 개념
- [ ] **의존성 규칙**
  ```
  Infrastructure → Adapters → Application → Domain
  (의존성은 항상 내부를 향함)
  ```

- [ ] **각 계층의 역할**
  - **Domain**: 비즈니스 엔티티, 핵심 로직
  - **Application**: Use Cases, 응용 비즈니스 규칙
  - **Adapters**: 외부와 내부를 연결
  - **Infrastructure**: 프레임워크, 외부 도구

- [ ] **Use Case 패턴**
  - 하나의 비즈니스 작업
  - Request/Response DTO
  - 단일 책임

### 의존성 역전 원칙 (DIP)
- [ ] Application은 구체적인 구현을 모름
- [ ] 인터페이스를 통한 추상화
- [ ] Infrastructure에서 구체화

---

## 🧪 테스트 작성

### 계층별 테스트
- [ ] **tests/domain/entities/Post.test.ts**
- [ ] **tests/application/use-cases/** (모든 Use Cases)
  - [ ] CreatePostUseCase.test.ts
  - [ ] GetAllPostsUseCase.test.ts
  - [ ] UpdatePostUseCase.test.ts
  - [ ] DeletePostUseCase.test.ts
- [ ] **tests/adapters/controllers/PostController.test.ts**
- [ ] **tests/adapters/presenters/CLIPostPresenter.test.ts**
- [ ] **tests/adapters/gateways/JsonPostRepository.test.ts**
- [ ] **E2E 테스트**

---

## 🎯 완료 기준

### 필수
- [ ] 모든 테스트 통과
- [ ] 테스트 커버리지 90% 이상
- [ ] 의존성 방향 검증
- [ ] `npm start` 실행 확인

### 아키텍처 검증
- [ ] Domain은 다른 계층을 import하지 않음
- [ ] Application은 Domain만 import
- [ ] Adapters는 Application과 Domain만 import
- [ ] Infrastructure는 모든 계층 import 가능

---

## 📚 문서화

- [ ] **README.md**
  - Clean Architecture 설명
  - 계층 구조 다이어그램

- [ ] **ARCHITECTURE.md**
  - 상세 아키텍처 문서
  - 각 계층의 역할
  - 의존성 규칙

---

## 🚀 다음 단계: 고급 기능

### Step 5 미리보기
- 사용자 인증 시스템
- 카테고리 및 태그
- 검색 기능
- 도메인 이벤트
- CQRS 패턴
- 캐싱 레이어

---

**현재 단계**: Step 4 - Clean Architecture
**학습 시간**: 5-7일
**난이도**: ⭐⭐⭐⭐ (고급)
**주요 개념**: Clean Architecture, Use Cases, 의존성 역전, DI Container
