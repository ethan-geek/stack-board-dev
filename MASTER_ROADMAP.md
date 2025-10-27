# CLI Board - 소프트웨어 아키텍처 학습 로드맵

## 🎯 프로젝트 목표

이 프로젝트는 **단순한 CLI 게시판 애플리케이션**을 다양한 소프트웨어 아키텍처 패턴을 적용하여 점진적으로 발전시키는 학습 프로젝트입니다.

함수형 프로그래밍부터 시작하여 Clean Architecture까지, 실제 소프트웨어 개발 과정에서 아키텍처가 어떻게 진화하는지 경험할 수 있습니다.

---

## 📂 프로젝트 구조

```
/workspace/
├── 📄 MASTER_ROADMAP.md          ← 이 파일 (전체 로드맵)
├── 📄 PROJECT_STRUCTURE.md       ← 프로젝트 구조 상세 설명
│
├── 📁 cli-board-step-0-basic/    ← Step 0: 기본 함수형
├── 📁 cli-board-step-1-class/    ← Step 1: 클래스 기반
├── 📁 cli-board-step-2-oop/      ← Step 2: OOP + TypeScript
├── 📁 cli-board-step-3-mvc/      ← Step 3: MVC 패턴
├── 📁 cli-board-step-4-clean/    ← Step 4: Clean Architecture
└── 📁 cli-board-step-5-advanced/ ← Step 5: 고급 기능
```

---

## 🗺️ 학습 경로

### 전체 흐름도

```
┌────────────────────────────────────────────────────────────┐
│  Step 0: 기본 함수형 프로그래밍                              │
│  - Node.js 기초, 단일 파일, 함수형 스타일                     │
│  학습 시간: 1-2일 | 난이도: ⭐                                │
└─────────────────┬──────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────────────────────────┐
│  Step 1: 클래스 기반 구조                                    │
│  - 클래스 도입, 관심사 분리, 의존성 주입, Jest 테스트          │
│  학습 시간: 2-3일 | 난이도: ⭐⭐                              │
└─────────────────┬──────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────────────────────────┐
│  Step 2: OOP + TypeScript                                  │
│  - OOP 4대 원칙, SOLID, TypeScript, 디자인 패턴              │
│  학습 시간: 3-5일 | 난이도: ⭐⭐⭐                            │
└─────────────────┬──────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────────────────────────┐
│  Step 3: MVC 패턴                                           │
│  - Model-View-Controller, async/await, ID 기반 데이터        │
│  학습 시간: 2-3일 | 난이도: ⭐⭐⭐                            │
└─────────────────┬──────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────────────────────────┐
│  Step 4: Clean Architecture                                │
│  - Use Cases, 의존성 역전, 계층 분리, DI Container            │
│  학습 시간: 5-7일 | 난이도: ⭐⭐⭐⭐                          │
└─────────────────┬──────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────────────────────────┐
│  Step 5: 고급 기능                                           │
│  - 인증, 카테고리, 검색, 도메인 이벤트, CQRS, 캐싱            │
│  학습 시간: 7-10일 | 난이도: ⭐⭐⭐⭐⭐                        │
└────────────────────────────────────────────────────────────┘

총 학습 시간: 3-4주
```

---

## 📚 단계별 상세 설명

### Step 0: 기본 함수형 프로그래밍

**디렉토리**: `cli-board-step-0-basic/`

#### 목표
- Node.js 기본 모듈 익히기 (fs, path, readline)
- 함수형 프로그래밍 스타일 이해
- 기본 CRUD 기능 구현

#### 주요 파일
```
cli-board-step-0-basic/
├── index.js          # 모든 로직
├── posts.json        # 데이터 파일
├── package.json
├── TODO.md           # 작업 목록
└── README.md
```

#### 핵심 개념
- 함수형 프로그래밍
- Node.js 비동기 처리
- JSON 파일 기반 데이터 관리
- readline을 이용한 CLI 입력

#### 문제점
- 모든 코드가 한 파일에 집중
- 테스트하기 어려운 구조
- 관심사 분리 부족
- 재사용성 낮음

---

### Step 1: 클래스 기반 구조

**디렉토리**: `cli-board-step-1-class/`

#### 목표
- 함수를 클래스로 리팩토링
- 관심사의 분리 (Separation of Concerns)
- 의존성 주입 패턴 적용
- 테스트 코드 작성 (Jest)

#### 주요 구조
```
src/
├── PostRepository.js    # 데이터 접근 계층
├── PostService.js       # 비즈니스 로직 계층
├── CLIInterface.js      # UI 계층
└── index.js             # 의존성 주입

tests/
├── PostRepository.test.js
├── PostService.test.js
└── CLIInterface.test.js
```

#### 핵심 개념
- 클래스 기반 프로그래밍
- Repository 패턴
- Service 패턴
- 의존성 주입 (Dependency Injection)
- 단위 테스트 (Jest, Mocking)

#### 개선점
✅ 책임이 명확히 분리됨
✅ 테스트 가능한 구조
✅ 재사용성 향상

---

### Step 2: OOP + TypeScript

**디렉토리**: `cli-board-step-2-oop/`

#### 목표
- TypeScript로 전환하여 타입 안정성 확보
- OOP 4대 원칙 적용
- SOLID 원칙 적용
- 디자인 패턴 활용

#### 주요 구조
```
src/
├── models/           # Post 도메인 모델
├── interfaces/       # 인터페이스 정의
├── repositories/     # BaseRepository, PostRepository
├── services/         # PostValidator, PostService
├── adapters/         # JsonStorageAdapter, InMemoryStorageAdapter
├── formatters/       # PostFormatter (Strategy 패턴)
├── cli/              # CLIInterface
└── index.ts
```

#### 핵심 개념

**OOP 4대 원칙**
- **캡슐화**: private 필드, getter/setter
- **상속**: BaseRepository 추상 클래스
- **다형성**: IStorageAdapter 다양한 구현
- **추상화**: 인터페이스를 통한 계약 정의

**SOLID 원칙**
- **S (SRP)**: PostValidator는 검증만
- **O (OCP)**: PostFormatter는 확장에 열려있음
- **L (LSP)**: Formatter들은 교체 가능
- **I (ISP)**: 인터페이스는 필요한 메서드만
- **D (DIP)**: 구체적 구현이 아닌 인터페이스에 의존

#### 디자인 패턴
- Repository 패턴
- Strategy 패턴 (PostFormatter)
- Template Method 패턴 (BaseRepository)
- Adapter 패턴 (StorageAdapter)

---

### Step 3: MVC 패턴

**디렉토리**: `cli-board-step-3-mvc/`

#### 목표
- MVC (Model-View-Controller) 패턴 적용
- 계층 간 명확한 책임 분리
- async/await 전환
- ID 기반 데이터 관리 (UUID)

#### 주요 구조
```
src/
├── models/           # Post, IPostRepository
├── views/            # PostView (출력 담당)
├── controllers/      # PostController (로직 조율)
├── repositories/     # JsonPostRepository
├── utils/            # InputHandler, IdGenerator
└── index.ts
```

#### 데이터 흐름
```
User Input
  → Controller (조율)
    → Model (데이터/로직)
    → View (출력)
  → User Output
```

#### 핵심 개념
- MVC 패턴의 각 계층 역할
- async/await 비동기 처리
- UUID를 이용한 고유 ID 관리
- 계층 간 데이터 흐름

---

### Step 4: Clean Architecture

**디렉토리**: `cli-board-step-4-clean/`

#### 목표
- Clean Architecture 적용
- 의존성 방향 규칙 준수 (내부 → 외부)
- Use Case 중심 설계
- 계층 간 완전한 분리

#### 계층 구조
```
┌─────────────────────────────────────────┐
│   Infrastructure (외부 계층)              │
│   - CLI, File System, DI Container       │
└──────────────┬──────────────────────────┘
               ↓ 의존성
┌──────────────────────────────────────────┐
│   Adapters (어댑터 계층)                   │
│   - Controllers, Presenters, Gateways    │
└──────────────┬──────────────────────────┘
               ↓ 의존성
┌──────────────────────────────────────────┐
│   Application (응용 계층)                  │
│   - Use Cases (비즈니스 규칙)              │
└──────────────┬──────────────────────────┘
               ↓ 의존성
┌──────────────────────────────────────────┐
│   Domain (엔티티 계층)                     │
│   - Entities (핵심 비즈니스 로직)          │
└──────────────────────────────────────────┘
```

#### 주요 구조
```
src/
├── domain/
│   └── entities/              # Post 엔티티
├── application/
│   ├── interfaces/            # IPostRepository
│   └── use-cases/             # CreatePost, GetAllPosts 등
├── adapters/
│   ├── controllers/           # PostController
│   ├── presenters/            # CLIPostPresenter
│   └── gateways/              # JsonPostRepository
├── infrastructure/
│   ├── cli/                   # CLIApplication
│   └── di/                    # Container (DI)
└── index.ts
```

#### 핵심 개념
- **Use Case 패턴**: 하나의 비즈니스 작업 단위
- **의존성 역전 원칙**: 고수준 모듈은 저수준 모듈에 의존하지 않음
- **경계 분리**: 각 계층은 명확한 경계를 가짐
- **DI Container**: 모든 의존성을 중앙에서 관리

#### 의존성 규칙
```
Infrastructure → Adapters → Application → Domain
(의존성은 항상 내부를 향함)
```

Domain은 어떤 계층도 모름
Application은 Domain만 알음
Adapters는 Application, Domain만 알음
Infrastructure는 모든 계층을 알 수 있음

---

### Step 5: 고급 기능

**디렉토리**: `cli-board-step-5-advanced/`

#### 목표
- Clean Architecture 기반 기능 확장
- 실전 프로젝트 수준의 기능 구현
- 고급 디자인 패턴 적용
- 엔터프라이즈 수준의 아키텍처

#### 추가 기능

**1. 사용자 인증 시스템**
- User 엔티티
- 비밀번호 해싱
- 세션 관리
- RegisterUser, Login Use Cases

**2. 카테고리 시스템**
- Category 엔티티
- Post에 카테고리 연결
- 카테고리별 게시글 조회

**3. 태그 시스템**
- Tag 엔티티
- Post에 여러 태그 추가
- 태그별 게시글 검색

**4. 검색 기능**
- ISearchEngine 인터페이스
- 전문 검색 엔진
- 고급 필터링 및 정렬

**5. 페이징 및 정렬**
- PaginationRequest/Response
- 다양한 정렬 옵션
- 페이지 단위 조회

**6. 도메인 이벤트**
- DomainEvent 패턴
- EventDispatcher
- PostCreated, PostUpdated 이벤트
- Event Handlers (로깅, 알림)

**7. CQRS 패턴**
- Command와 Query 분리
- CommandBus, QueryBus
- 읽기/쓰기 최적화

**8. 캐싱 레이어**
- CachedRepository (Decorator 패턴)
- TTL 기반 캐시
- 캐시 무효화 전략

**9. 로깅 시스템**
- ILogger 인터페이스
- ConsoleLogger, FileLogger
- 로그 레벨 관리

**10. DTO 및 검증**
- CreatePostDto, UpdatePostDto
- 입력 검증 로직
- ValidationError 처리

#### 주요 구조
```
src/
├── domain/
│   ├── entities/         # Post, User, Category, Tag
│   ├── events/           # Domain Events
│   └── value-objects/    # Email, etc.
├── application/
│   ├── use-cases/        # 모든 Use Cases
│   ├── dto/              # Data Transfer Objects
│   ├── interfaces/       # Repository 인터페이스
│   └── services/         # EventDispatcher, etc.
├── adapters/
│   ├── controllers/
│   ├── presenters/
│   └── gateways/         # Repositories, SearchEngine
├── infrastructure/
│   ├── cli/              # CLI Application, Commands
│   ├── di/               # DI Container
│   ├── logging/          # Loggers
│   └── config/           # Configuration
└── index.ts
```

---

## 🎓 학습 목표 및 성과

### 학습 후 달성 가능한 능력

✅ **아키텍처 설계 능력**
- 다양한 아키텍처 패턴 이해 및 적용
- 프로젝트 규모에 맞는 아키텍처 선택
- 확장 가능한 구조 설계

✅ **코드 품질 향상**
- SOLID 원칙 적용
- 디자인 패턴 활용
- 테스트 가능한 코드 작성

✅ **TypeScript 전문성**
- 타입 시스템 활용
- 인터페이스와 추상 클래스
- 제네릭 프로그래밍

✅ **테스트 능력**
- 단위 테스트 작성
- 통합 테스트
- E2E 테스트
- 모킹 기법

✅ **엔터프라이즈 개발 경험**
- Clean Architecture
- 도메인 주도 설계 (DDD) 기초
- CQRS 패턴
- 이벤트 기반 아키텍처

---

## 📖 학습 방법

### 1. 순차적 학습 (권장)
```bash
# Step 0부터 시작
cd cli-board-step-0-basic
cat TODO.md
cat README.md
npm install
npm start

# 완료 후 다음 단계
cd ../cli-board-step-1-class
```

### 2. 이전 단계와 비교
```bash
# 코드 차이 확인
diff -r cli-board-step-0-basic cli-board-step-1-class

# 특정 파일 비교
diff cli-board-step-0-basic/index.js \
     cli-board-step-1-class/src/index.js
```

### 3. 학습 내용 정리
- 각 단계의 CONCEPTS.md 작성
- 어려웠던 부분 메모
- 핵심 개념 정리

### 4. 실습 및 응용
- 코드를 직접 타이핑
- 새로운 기능 추가 시도
- 다른 방식으로 구현 시도

---

## 📋 체크리스트

### 전체 진행 상황
- [ ] Step 0: 기본 함수형 프로그래밍
- [ ] Step 1: 클래스 기반 구조
- [ ] Step 2: OOP + TypeScript
- [ ] Step 3: MVC 패턴
- [ ] Step 4: Clean Architecture
- [ ] Step 5: 고급 기능

### 각 단계 완료 기준
- [ ] TODO.md의 모든 항목 완료
- [ ] 모든 테스트 통과
- [ ] README 작성
- [ ] CONCEPTS.md 정리
- [ ] 실행 확인 (`npm start`)

---

## 💡 학습 팁

### ✅ Do (권장)
1. **한 번에 한 단계씩**: 급하게 건너뛰지 말 것
2. **코드 직접 타이핑**: 복사하지 말고 직접 작성
3. **테스트 작성**: 모든 기능에 테스트 작성
4. **문서화**: 배운 내용을 문서로 정리
5. **이전 코드와 비교**: 변화를 명확히 이해
6. **질문하기**: 이해 안 되는 부분은 검색하고 질문

### ❌ Don't (피해야 할 것)
1. ~~단계 건너뛰기~~: 기초가 중요
2. ~~코드만 복사~~: 이해 없는 복사는 의미 없음
3. ~~테스트 생략~~: 테스트는 필수
4. ~~이론만 공부~~: 실습이 가장 중요
5. ~~한 번에 모두~~: 분산 학습이 효과적

---

## 📚 참고 자료

### 필수 자료
- [Clean Architecture (Uncle Bob)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID 원칙](https://www.digitalocean.com/community/conceptual_articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design)
- [TypeScript 공식 문서](https://www.typescriptlang.org/docs/)

### 추천 도서
- "Clean Architecture" - Robert C. Martin
- "Domain-Driven Design" - Eric Evans
- "Patterns of Enterprise Application Architecture" - Martin Fowler
- "Refactoring" - Martin Fowler

### 온라인 강의
- TypeScript 기초 강의
- Jest 테스팅 강의
- Clean Architecture 강의

---

## 🚀 다음 단계

### 프로젝트 완료 후
1. **포트폴리오 작성**
   - GitHub에 코드 정리
   - 각 단계별 설명 README 작성
   - 아키텍처 다이어그램 작성

2. **블로그 포스팅**
   - 학습 과정 공유
   - 각 아키텍처 패턴 설명
   - 문제 해결 과정

3. **추가 학습**
   - 다른 언어로 구현 (Java, Go, Python)
   - 웹 API로 전환 (Express, NestJS)
   - 데이터베이스 연동 (PostgreSQL, MongoDB)
   - 프론트엔드 추가 (React, Vue)
   - 마이크로서비스로 확장

---

## 🏆 마치며

이 프로젝트를 통해:

- ✨ **함수형 → 클래스 → OOP → MVC → Clean Architecture**의 진화 과정을 경험
- ✨ **실전 소프트웨어 아키텍처**를 몸으로 체득
- ✨ **테스트 가능하고 유지보수 가능한 코드** 작성 능력 향상
- ✨ **엔터프라이즈 수준의 설계** 능력 습득

이제 당신은 어떤 규모의 프로젝트도 적절한 아키텍처로 설계할 수 있습니다!

**행운을 빕니다! 🚀**

---

**시작하기**:
```bash
cd cli-board-step-0-basic
cat TODO.md
npm start
```

**질문이나 피드백**:
- GitHub Issues
- 학습 커뮤니티
- 멘토에게 질문

**Happy Coding!** 💻
