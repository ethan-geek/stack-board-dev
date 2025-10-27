# 브랜치별 작업 체크리스트

각 브랜치에서 완료해야 할 작업 목록입니다. 체크박스를 활용하여 진행 상황을 추적하세요.

---

## `main` - 기본 함수형 구조

**현재 상태:** 완료 ✓

- [x] 기본 CRUD 기능 구현 (함수형)
- [x] Node.js 기본 모듈 사용 (fs, path, readline)
- [x] posts.json 파일 기반 저장
- [x] package.json 설정
- [x] README 작성

---

## `step-1-class-refactor` - 클래스 도입

### 프로젝트 구조

- [ ] src/ 디렉토리 생성
- [ ] tests/ 디렉토리 생성
- [ ] 기존 index.js를 src/로 이동

### 코드 작성

- [ ] **PostRepository.js** 작성
  - [ ] findAll() 메서드
  - [ ] findByTitle() 메서드
  - [ ] save() 메서드
  - [ ] update() 메서드
  - [ ] delete() 메서드

- [ ] **PostService.js** 작성
  - [ ] createPost() 메서드
  - [ ] getAllPosts() 메서드
  - [ ] updatePost() 메서드
  - [ ] deletePost() 메서드
  - [ ] 비즈니스 로직 검증

- [ ] **CLIInterface.js** 작성
  - [ ] start() 메서드
  - [ ] 명령어 핸들러 (add, list, update, delete, help, exit)
  - [ ] 사용자 입력 처리

- [ ] **src/index.js** 작성
  - [ ] 의존성 주입
  - [ ] 애플리케이션 시작

### 테스트

- [ ] Jest 설치 및 설정
  - [ ] `npm install --save-dev jest`
  - [ ] jest.config.js 작성
  - [ ] package.json scripts 수정

- [ ] **tests/PostRepository.test.js** 작성
  - [ ] findAll() 테스트
  - [ ] findByTitle() 테스트
  - [ ] save() 테스트
  - [ ] update() 테스트
  - [ ] delete() 테스트

- [ ] **tests/PostService.test.js** 작성
  - [ ] createPost() 테스트 (성공 케이스)
  - [ ] createPost() 테스트 (검증 실패)
  - [ ] createPost() 테스트 (중복 제목)
  - [ ] updatePost() 테스트
  - [ ] deletePost() 테스트

- [ ] **tests/CLIInterface.test.js** 작성 (선택사항)

- [ ] 모든 테스트 통과 확인
  - [ ] `npm test` 실행
  - [ ] 테스트 커버리지 확인

### 문서화

- [ ] README 업데이트
  - [ ] 클래스 기반 구조 설명
  - [ ] 각 클래스의 책임 설명
  - [ ] 의존성 주입 개념 설명
  - [ ] 테스트 실행 방법

### 최종 확인

- [ ] `npm start` 실행 확인
- [ ] 모든 기능 동작 확인 (add, list, update, delete)
- [ ] 코드 리뷰 및 리팩토링
- [ ] Git 커밋

```bash
git add .
git commit -m "refactor: 함수형 코드를 클래스 기반 구조로 리팩토링"
```

---

## `step-2-oop-principles` - OOP + TypeScript

### TypeScript 설정

- [ ] TypeScript 및 관련 패키지 설치
  - [ ] `npm install --save-dev typescript @types/node ts-node`
  - [ ] `npm install --save-dev ts-jest @types/jest`

- [ ] **tsconfig.json** 작성
  - [ ] target: ES2020
  - [ ] module: commonjs
  - [ ] strict: true
  - [ ] outDir: ./dist
  - [ ] rootDir: ./src

- [ ] **jest.config.js** 수정 (ts-jest preset)

- [ ] **package.json scripts** 수정
  - [ ] build: tsc
  - [ ] start: build && node dist/index.js
  - [ ] dev: ts-node src/index.ts

### 도메인 모델

- [ ] **src/models/Post.ts** 작성
  - [ ] private 필드 (캡슐화)
  - [ ] getter 메서드
  - [ ] 검증 로직 (validateTitle, validateContent)
  - [ ] matches() 메서드 (검색 기능)
  - [ ] toJSON() 메서드
  - [ ] fromJSON() 정적 메서드

### 인터페이스

- [ ] **src/interfaces/IPostRepository.ts** 작성
  - [ ] findAll() 시그니처
  - [ ] findByTitle() 시그니처
  - [ ] save() 시그니처
  - [ ] update() 시그니처
  - [ ] delete() 시그니처

- [ ] **src/interfaces/IStorageAdapter.ts** 작성
  - [ ] read() 시그니처
  - [ ] write() 시그니처

### 추상 클래스

- [ ] **src/repositories/BaseRepository.ts** 작성
  - [ ] protected storageAdapter
  - [ ] readAll() 공통 메서드
  - [ ] writeAll() 공통 메서드
  - [ ] abstract findAll() 선언
  - [ ] abstract save() 선언

### Storage Adapters

- [ ] **src/adapters/JsonStorageAdapter.ts** 작성
  - [ ] IStorageAdapter<T> 구현
  - [ ] read() 구현 (파일 읽기)
  - [ ] write() 구현 (파일 쓰기)
  - [ ] 에러 처리 (ENOENT)

- [ ] **src/adapters/InMemoryStorageAdapter.ts** 작성
  - [ ] IStorageAdapter<T> 구현
  - [ ] read() 구현 (메모리)
  - [ ] write() 구현 (메모리)
  - [ ] clear() 테스트용 메서드

### Repository

- [ ] **src/repositories/PostRepository.ts** 작성
  - [ ] BaseRepository 상속
  - [ ] IPostRepository 구현
  - [ ] findAll() 구현
  - [ ] findByTitle() 구현
  - [ ] save() 구현
  - [ ] update() 구현
  - [ ] delete() 구현

### Services

- [ ] **src/services/PostValidator.ts** 작성 (SRP)
  - [ ] validate() 메서드
  - [ ] validateUpdate() 메서드
  - [ ] ValidationResult 인터페이스

- [ ] **src/services/PostService.ts** 작성
  - [ ] constructor (DI: repository, validator)
  - [ ] createPost() 구현
  - [ ] getAllPosts() 구현
  - [ ] updatePost() 구현
  - [ ] deletePost() 구현
  - [ ] searchPosts() 구현 (새 기능)

### Formatters (OCP)

- [ ] **src/formatters/PostFormatter.ts** 작성
  - [ ] abstract format() 메서드
  - [ ] formatMultiple() 공통 메서드

- [ ] **SimplePostFormatter** 구현
  - [ ] format() 구현 (간단한 형식)

- [ ] **DetailedPostFormatter** 구현
  - [ ] format() 구현 (상세 형식)

### CLI

- [ ] **src/cli/CLIInterface.ts** 작성
  - [ ] TypeScript로 전환
  - [ ] PostFormatter 의존성 추가
  - [ ] search 명령어 추가
  - [ ] 타입 안정성 확보

### 메인 파일

- [ ] **src/index.ts** 작성
  - [ ] 모든 의존성 생성
  - [ ] DI Container 패턴
  - [ ] 애플리케이션 시작

### 테스트 (TypeScript)

- [ ] **tests/models/Post.test.ts**
  - [ ] 생성자 테스트
  - [ ] 검증 로직 테스트
  - [ ] matches() 테스트
  - [ ] toJSON/fromJSON 테스트

- [ ] **tests/services/PostValidator.test.ts**
  - [ ] validate() 테스트
  - [ ] validateUpdate() 테스트

- [ ] **tests/services/PostService.test.ts**
  - [ ] 모든 메서드 테스트
  - [ ] 모킹 사용
  - [ ] searchPosts() 테스트

- [ ] **tests/adapters/JsonStorageAdapter.test.ts**
  - [ ] read/write 테스트

- [ ] **tests/adapters/InMemoryStorageAdapter.test.ts**
  - [ ] read/write 테스트

- [ ] **tests/repositories/PostRepository.test.ts**
  - [ ] 모든 메서드 테스트

- [ ] **tests/formatters/PostFormatter.test.ts**
  - [ ] SimplePostFormatter 테스트
  - [ ] DetailedPostFormatter 테스트

### SOLID 원칙 검증

- [ ] **S (SRP)**: 각 클래스가 하나의 책임만 가지는가?
- [ ] **O (OCP)**: 새 기능 추가 시 기존 코드 수정이 필요없는가?
- [ ] **L (LSP)**: 자식 클래스가 부모 클래스를 대체할 수 있는가?
- [ ] **I (ISP)**: 인터페이스가 불필요한 메서드를 포함하지 않는가?
- [ ] **D (DIP)**: 구체적인 구현이 아닌 인터페이스에 의존하는가?

### 문서화

- [ ] README 업데이트
  - [ ] TypeScript 사용법
  - [ ] OOP 개념 설명
  - [ ] SOLID 원칙 적용 예시
  - [ ] 새로운 search 기능 설명

### 최종 확인

- [ ] `npm run build` 빌드 확인
- [ ] `npm start` 실행 확인
- [ ] `npm test` 모든 테스트 통과
- [ ] 테스트 커버리지 80% 이상
- [ ] 타입 에러 없음 확인
- [ ] Git 커밋

```bash
git add .
git commit -m "refactor: OOP 원칙 적용 및 TypeScript 전환"
```

---

## `step-3-mvc-pattern` - MVC 패턴

### 프로젝트 구조 재구성

- [ ] src/models/ 디렉토리
- [ ] src/views/ 디렉토리
- [ ] src/controllers/ 디렉토리
- [ ] src/repositories/ 디렉토리
- [ ] src/utils/ 디렉토리

### Model 계층

- [ ] **src/models/Post.ts** 개선
  - [ ] id 필드 추가
  - [ ] updatedAt 필드 추가
  - [ ] update() 메서드 개선

- [ ] **src/models/IPostRepository.ts** 개선
  - [ ] findById() 메서드 추가
  - [ ] 모든 메서드 async 전환

### View 계층

- [ ] **src/views/PostView.ts** 작성
  - [ ] displayWelcome() 메서드
  - [ ] displayMenu() 메서드
  - [ ] displayPost() 메서드
  - [ ] displayPosts() 메서드
  - [ ] displayError() 메서드
  - [ ] displaySuccess() 메서드

### Controller 계층

- [ ] **src/controllers/PostController.ts** 작성
  - [ ] constructor (DI: repository, view, inputHandler)
  - [ ] handleAddPost() 메서드
  - [ ] handleListPosts() 메서드
  - [ ] handleUpdatePost() 메서드
  - [ ] handleDeletePost() 메서드

### Utils

- [ ] **src/utils/InputHandler.ts** 작성
  - [ ] prompt() 메서드
  - [ ] readline 래핑

- [ ] **src/utils/IdGenerator.ts** 작성
  - [ ] generateId() 함수 (UUID)

### Repository 개선

- [ ] **src/repositories/JsonPostRepository.ts** 개선
  - [ ] async/await 전환
  - [ ] findById() 구현
  - [ ] id 기반 로직 추가

- [ ] **src/repositories/InMemoryPostRepository.ts** 작성 (테스트용)
  - [ ] 메모리 기반 구현
  - [ ] async/await 구현

### 메인 파일

- [ ] **src/index.ts** 작성
  - [ ] MVC 컴포넌트 초기화
  - [ ] 의존성 주입
  - [ ] 애플리케이션 루프

### 테스트

- [ ] **tests/models/Post.test.ts** 업데이트
  - [ ] id 필드 테스트
  - [ ] update() 메서드 테스트

- [ ] **tests/views/PostView.test.ts** 작성
  - [ ] 모든 display 메서드 테스트

- [ ] **tests/controllers/PostController.test.ts** 작성
  - [ ] 모든 핸들러 메서드 테스트
  - [ ] 모킹 사용

- [ ] **tests/utils/IdGenerator.test.ts** 작성

- [ ] 통합 테스트 작성
  - [ ] Controller + Repository + View

### 문서화

- [ ] README 업데이트
  - [ ] MVC 패턴 설명
  - [ ] 각 계층의 역할
  - [ ] 데이터 흐름 다이어그램

### 최종 확인

- [ ] `npm test` 모든 테스트 통과
- [ ] `npm start` 실행 확인
- [ ] MVC 분리 확인
- [ ] Git 커밋

```bash
git add .
git commit -m "refactor: MVC 패턴 적용"
```

---

## `step-4-clean-architecture` - Clean Architecture

### 프로젝트 구조 재구성

- [ ] src/domain/ (엔티티 계층)
- [ ] src/application/ (응용 계층)
- [ ] src/adapters/ (어댑터 계층)
- [ ] src/infrastructure/ (외부 계층)

### Domain 계층 (최내부)

- [ ] **src/domain/entities/Post.ts** 작성
  - [ ] private 생성자
  - [ ] static create() 팩토리 메서드
  - [ ] static reconstitute() 메서드
  - [ ] update() 메서드
  - [ ] validate() 메서드
  - [ ] 불변성 보장

### Application 계층 (Use Cases)

- [ ] **src/application/interfaces/IPostRepository.ts** 작성
  - [ ] 인터페이스 정의

- [ ] **src/application/use-cases/CreatePostUseCase.ts** 작성
  - [ ] Request/Response 인터페이스
  - [ ] execute() 메서드
  - [ ] 비즈니스 규칙 구현

- [ ] **src/application/use-cases/GetAllPostsUseCase.ts** 작성
  - [ ] execute() 메서드

- [ ] **src/application/use-cases/UpdatePostUseCase.ts** 작성
  - [ ] Request/Response 인터페이스
  - [ ] execute() 메서드

- [ ] **src/application/use-cases/DeletePostUseCase.ts** 작성
  - [ ] Request/Response 인터페이스
  - [ ] execute() 메서드

### Adapters 계층

#### Controllers
- [ ] **src/adapters/controllers/PostController.ts** 작성
  - [ ] Use Case 의존성
  - [ ] Presenter 의존성
  - [ ] createPost() 메서드
  - [ ] getAllPosts() 메서드
  - [ ] updatePost() 메서드
  - [ ] deletePost() 메서드

#### Presenters
- [ ] **src/adapters/presenters/IPostPresenter.ts** 작성
  - [ ] 인터페이스 정의

- [ ] **src/adapters/presenters/CLIPostPresenter.ts** 작성
  - [ ] presentCreatePost() 구현
  - [ ] presentAllPosts() 구현
  - [ ] presentUpdatePost() 구현
  - [ ] presentDeletePost() 구현

#### Gateways
- [ ] **src/adapters/gateways/JsonPostRepository.ts** 작성
  - [ ] IPostRepository 구현
  - [ ] findAll() 구현
  - [ ] findById() 구현
  - [ ] findByTitle() 구현
  - [ ] save() 구현
  - [ ] update() 구현
  - [ ] delete() 구현

### Infrastructure 계층

#### CLI Application
- [ ] **src/infrastructure/cli/CLIApplication.ts** 작성
  - [ ] start() 메서드
  - [ ] 명령어 라우팅
  - [ ] 입력 처리

- [ ] **src/infrastructure/cli/IInputHandler.ts** 작성
  - [ ] 인터페이스 정의

- [ ] **src/infrastructure/cli/ReadlineInputHandler.ts** 작성
  - [ ] prompt() 구현

#### DI Container
- [ ] **src/infrastructure/di/Container.ts** 작성
  - [ ] createApplication() 정적 메서드
  - [ ] 모든 의존성 생성 및 주입

### 메인 파일

- [ ] **src/index.ts** 작성
  - [ ] Container 사용
  - [ ] 애플리케이션 시작
  - [ ] 에러 처리

### 의존성 방향 검증

- [ ] Domain은 다른 계층을 import하지 않음
- [ ] Application은 Domain만 import
- [ ] Adapters는 Application과 Domain만 import
- [ ] Infrastructure는 모든 계층 import 가능

### 테스트

- [ ] **tests/domain/entities/Post.test.ts**
  - [ ] 모든 엔티티 로직 테스트

- [ ] **tests/application/use-cases/** (모든 Use Case)
  - [ ] CreatePostUseCase.test.ts
  - [ ] GetAllPostsUseCase.test.ts
  - [ ] UpdatePostUseCase.test.ts
  - [ ] DeletePostUseCase.test.ts

- [ ] **tests/adapters/controllers/PostController.test.ts**
  - [ ] 모든 컨트롤러 메서드 테스트

- [ ] **tests/adapters/presenters/CLIPostPresenter.test.ts**
  - [ ] 모든 프레젠터 메서드 테스트

- [ ] **tests/adapters/gateways/JsonPostRepository.test.ts**
  - [ ] 모든 리포지토리 메서드 테스트

- [ ] **E2E 테스트** 작성
  - [ ] 전체 플로우 테스트

### 문서화

- [ ] README 업데이트
  - [ ] Clean Architecture 설명
  - [ ] 계층 구조 다이어그램
  - [ ] 의존성 방향 설명
  - [ ] Use Case 목록

- [ ] **ARCHITECTURE.md** 작성
  - [ ] 상세 아키텍처 문서
  - [ ] 각 계층의 역할
  - [ ] 의존성 규칙

### 최종 확인

- [ ] `npm test` 모든 테스트 통과
- [ ] 테스트 커버리지 90% 이상
- [ ] `npm start` 실행 확인
- [ ] 의존성 방향 검증
- [ ] Git 커밋

```bash
git add .
git commit -m "refactor: Clean Architecture 적용"
```

---

## `step-5-advanced-features` - 고급 기능

### 사용자 인증 시스템

- [ ] **src/domain/entities/User.ts** 작성
  - [ ] User 엔티티
  - [ ] 비밀번호 해싱
  - [ ] authenticate() 메서드

- [ ] **src/application/use-cases/users/** 작성
  - [ ] RegisterUserUseCase.ts
  - [ ] LoginUseCase.ts

- [ ] **IUserRepository** 및 구현체
  - [ ] 인터페이스 정의
  - [ ] JsonUserRepository 구현

- [ ] **ISessionManager** 및 구현체
  - [ ] 세션 관리 인터페이스
  - [ ] InMemorySessionManager 구현

### 카테고리 시스템

- [ ] **src/domain/entities/Category.ts** 작성
  - [ ] Category 엔티티

- [ ] **Post 엔티티에 카테고리 추가**
  - [ ] categoryId 필드
  - [ ] assignCategory() 메서드

- [ ] **src/application/use-cases/categories/** 작성
  - [ ] CreateCategoryUseCase.ts
  - [ ] GetCategoriesUseCase.ts
  - [ ] GetPostsByCategoryUseCase.ts

- [ ] **ICategoryRepository** 및 구현체

### 태그 시스템

- [ ] **src/domain/entities/Tag.ts** 작성
  - [ ] Tag 엔티티

- [ ] **Post 엔티티에 태그 추가**
  - [ ] tags Set 필드
  - [ ] addTag() 메서드
  - [ ] removeTag() 메서드

- [ ] **GetPostsByTagUseCase.ts** 작성

### 검색 기능

- [ ] **ISearchEngine** 인터페이스 작성
  - [ ] search() 메서드 정의

- [ ] **SimpleSearchEngine** 구현
  - [ ] 제목/내용 전문 검색
  - [ ] 키워드 매칭

- [ ] **SearchPostsUseCase.ts** 작성
  - [ ] 검색어 처리
  - [ ] 카테고리 필터링
  - [ ] 정렬 옵션

### 페이징 및 정렬

- [ ] **PaginationRequest** 인터페이스
  - [ ] page, pageSize
  - [ ] sortBy, order

- [ ] **PaginationResponse** 인터페이스
  - [ ] items, totalItems
  - [ ] totalPages, currentPage

- [ ] **GetPostsWithPaginationUseCase.ts** 작성
  - [ ] 페이징 로직
  - [ ] 정렬 로직

### 도메인 이벤트

- [ ] **src/domain/events/** 디렉토리 작성
  - [ ] DomainEvent.ts (인터페이스)
  - [ ] PostCreatedEvent.ts
  - [ ] PostUpdatedEvent.ts
  - [ ] PostDeletedEvent.ts

- [ ] **Post 엔티티에 이벤트 추가**
  - [ ] domainEvents 배열
  - [ ] addDomainEvent() 메서드
  - [ ] getDomainEvents() 메서드
  - [ ] clearDomainEvents() 메서드

- [ ] **EventDispatcher** 작성
  - [ ] register() 메서드
  - [ ] dispatch() 메서드

- [ ] **EventHandler** 구현
  - [ ] PostCreatedEventHandler
  - [ ] 로깅, 알림 등

### CQRS 패턴 (선택사항)

- [ ] **Command** 인터페이스
  - [ ] execute() 메서드

- [ ] **Query** 인터페이스
  - [ ] execute() 메서드

- [ ] **CommandBus** 작성
  - [ ] dispatch() 메서드

- [ ] **QueryBus** 작성
  - [ ] dispatch() 메서드

- [ ] 기존 Use Case를 Command/Query로 전환

### 캐싱 레이어

- [ ] **CachedPostRepository** 작성
  - [ ] Decorator 패턴
  - [ ] 메모리 캐시
  - [ ] TTL 설정

- [ ] **캐시 무효화 전략**
  - [ ] 저장 시 캐시 갱신
  - [ ] 삭제 시 캐시 제거

### 로깅 시스템

- [ ] **ILogger** 인터페이스 작성
  - [ ] debug(), info(), warn(), error()

- [ ] **ConsoleLogger** 구현
  - [ ] 로그 레벨 설정
  - [ ] 포맷팅

- [ ] **FileLogger** 구현 (선택사항)
  - [ ] 파일 기반 로깅

- [ ] 모든 Use Case에 로깅 추가

### DTO 및 검증

- [ ] **src/application/dto/** 작성
  - [ ] CreatePostDto.ts
  - [ ] UpdatePostDto.ts
  - [ ] 각 DTO에 validate() 메서드

### CLI 개선

- [ ] **Command 패턴** 적용
  - [ ] BaseCommand 추상 클래스
  - [ ] AddCommand, ListCommand 등

- [ ] **새로운 명령어 추가**
  - [ ] register, login
  - [ ] category
  - [ ] tag
  - [ ] search (고급 검색)

- [ ] **에러 처리 개선**
  - [ ] 사용자 친화적 에러 메시지

### 테스트

- [ ] 모든 새 기능에 대한 단위 테스트
- [ ] 통합 테스트
- [ ] E2E 테스트
- [ ] 성능 테스트

### 문서화

- [ ] README 업데이트
  - [ ] 모든 새 기능 설명
  - [ ] 사용 예시

- [ ] **API_DOCUMENTATION.md** 작성
  - [ ] 모든 Use Case 문서화

- [ ] **ADVANCED_FEATURES.md** 작성
  - [ ] 도메인 이벤트 설명
  - [ ] CQRS 패턴 설명
  - [ ] 캐싱 전략 설명

### 최종 확인

- [ ] `npm test` 모든 테스트 통과
- [ ] 테스트 커버리지 85% 이상
- [ ] `npm start` 실행 확인
- [ ] 모든 기능 동작 확인
- [ ] 성능 테스트
- [ ] Git 커밋

```bash
git add .
git commit -m "feat: 고급 기능 추가 (인증, 카테고리, 태그, 검색, 이벤트)"
```

---

## 최종 점검

### 전체 브랜치 확인

- [ ] 모든 브랜치가 생성되었는가?
- [ ] 각 브랜치의 README가 작성되었는가?
- [ ] 각 브랜치의 테스트가 통과하는가?

### 브랜치 간 비교

```bash
# 각 단계별 변경사항 확인
git diff main step-1-class-refactor
git diff step-1-class-refactor step-2-oop-principles
git diff step-2-oop-principles step-3-mvc-pattern
git diff step-3-mvc-pattern step-4-clean-architecture
git diff step-4-clean-architecture step-5-advanced-features
```

### 문서화 완료 확인

- [ ] ARCHITECTURE_ROADMAP.md
- [ ] IMPLEMENTATION_GUIDE.md
- [ ] BRANCH_CHECKLIST.md (이 파일)
- [ ] 각 브랜치의 README.md

### 학습 자료

- [ ] 각 단계별 핵심 개념 정리
- [ ] 참고 자료 링크 추가
- [ ] 예제 코드 추가

---

## 팁

1. **한 번에 하나의 브랜치씩 작업하세요**
   - 각 브랜치를 완전히 완료한 후 다음 단계로 이동하세요.

2. **테스트를 먼저 작성하세요 (TDD)**
   - 테스트를 먼저 작성하면 요구사항이 명확해집니다.

3. **작은 단위로 커밋하세요**
   - 각 기능이 완성될 때마다 커밋하세요.

4. **코드 리뷰를 하세요**
   - 각 단계가 끝나면 스스로 코드를 리뷰하세요.
   - 다른 사람에게 설명할 수 있는지 확인하세요.

5. **문서를 최신 상태로 유지하세요**
   - README와 주석을 항상 업데이트하세요.

6. **이전 브랜치와 비교하세요**
   - `git diff`를 사용하여 변경사항을 확인하세요.
   - 아키텍처의 진화 과정을 이해하세요.

---

이 체크리스트를 활용하여 체계적으로 학습하세요!
