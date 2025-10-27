# Step 5: 고급 기능 - TODO

## 📚 이 단계의 목표
- Clean Architecture 기반 기능 확장
- 실전 프로젝트 수준의 기능 구현
- 고급 디자인 패턴 적용
- 엔터프라이즈 수준의 아키텍처

---

## ✅ 작업 체크리스트

### 1. 사용자 인증 시스템
- [ ] **Domain Entities**
  - [ ] User.ts 엔티티
  - [ ] 비밀번호 해싱 (bcrypt)
  - [ ] authenticate() 메서드

- [ ] **Use Cases**
  - [ ] RegisterUserUseCase.ts
  - [ ] LoginUseCase.ts

- [ ] **Repositories & Services**
  - [ ] IUserRepository 인터페이스
  - [ ] JsonUserRepository 구현
  - [ ] ISessionManager 인터페이스
  - [ ] InMemorySessionManager 구현

### 2. 카테고리 시스템
- [ ] **Domain**
  - [ ] Category.ts 엔티티
  - [ ] Post에 categoryId 추가

- [ ] **Use Cases**
  - [ ] CreateCategoryUseCase.ts
  - [ ] GetCategoriesUseCase.ts
  - [ ] GetPostsByCategoryUseCase.ts

- [ ] **Repository**
  - [ ] ICategoryRepository
  - [ ] JsonCategoryRepository

### 3. 태그 시스템
- [ ] **Domain**
  - [ ] Tag.ts 엔티티
  - [ ] Post에 tags Set 추가
  - [ ] addTag(), removeTag() 메서드

- [ ] **Use Cases**
  - [ ] AddTagToPostUseCase.ts
  - [ ] GetPostsByTagUseCase.ts

### 4. 검색 기능
- [ ] **Search Engine 인터페이스**
  - [ ] ISearchEngine.ts
  - [ ] search() 메서드

- [ ] **구현**
  - [ ] SimpleSearchEngine.ts
    - 제목/내용 전문 검색
    - 키워드 매칭

- [ ] **Use Case**
  - [ ] SearchPostsUseCase.ts
    - 검색어 처리
    - 카테고리 필터링
    - 정렬 옵션

### 5. 페이징 및 정렬
- [ ] **인터페이스**
  - [ ] PaginationRequest 인터페이스
  - [ ] PaginationResponse<T> 인터페이스

- [ ] **Use Case**
  - [ ] GetPostsWithPaginationUseCase.ts
    - 페이징 로직
    - 정렬 로직 (createdAt, updatedAt, title)

### 6. 도메인 이벤트
- [ ] **Domain Events**
  - [ ] DomainEvent.ts 인터페이스
  - [ ] PostCreatedEvent.ts
  - [ ] PostUpdatedEvent.ts
  - [ ] PostDeletedEvent.ts

- [ ] **Post 엔티티에 이벤트 추가**
  - [ ] domainEvents 배열
  - [ ] addDomainEvent() 메서드
  - [ ] getDomainEvents() 메서드
  - [ ] clearDomainEvents() 메서드

- [ ] **Event Dispatcher**
  - [ ] EventDispatcher.ts
  - [ ] register() 메서드
  - [ ] dispatch() 메서드

- [ ] **Event Handlers**
  - [ ] PostCreatedEventHandler.ts
  - [ ] 로깅, 알림 등

### 7. CQRS 패턴 (선택사항)
- [ ] **Command 인터페이스**
  - [ ] Command.ts
  - [ ] execute() 메서드

- [ ] **Query 인터페이스**
  - [ ] Query<T>.ts
  - [ ] execute() 메서드

- [ ] **Buses**
  - [ ] CommandBus.ts
  - [ ] QueryBus.ts

- [ ] **기존 Use Case를 Command/Query로 전환**

### 8. 캐싱 레이어
- [ ] **CachedPostRepository.ts**
  - [ ] Decorator 패턴
  - [ ] 메모리 캐시 (Map)
  - [ ] TTL 설정
  - [ ] 캐시 무효화 전략

### 9. 로깅 시스템
- [ ] **ILogger 인터페이스**
  - [ ] debug(), info(), warn(), error()
  - [ ] LogLevel enum

- [ ] **구현**
  - [ ] ConsoleLogger.ts
    - 로그 레벨 설정
    - 포맷팅
  - [ ] FileLogger.ts (선택사항)

- [ ] **모든 Use Case에 로깅 추가**

### 10. DTO 및 검증
- [ ] **src/application/dto/**
  - [ ] CreatePostDto.ts
  - [ ] UpdatePostDto.ts
  - [ ] 각 DTO에 validate() 메서드

### 11. CLI 개선
- [ ] **Command 패턴 적용**
  - [ ] BaseCommand 추상 클래스
  - [ ] AddCommand.ts
  - [ ] ListCommand.ts
  - [ ] SearchCommand.ts 등

- [ ] **새로운 명령어**
  - [ ] register - 사용자 등록
  - [ ] login - 로그인
  - [ ] category - 카테고리 관리
  - [ ] tag - 태그 관리
  - [ ] search - 고급 검색

---

## 📖 학습 과제

### 고급 패턴
- [ ] **Domain Events**
  - 도메인 로직과 부가 기능 분리
  - 이벤트 기반 아키텍처

- [ ] **CQRS (Command Query Responsibility Segregation)**
  - 명령과 조회 분리
  - 성능 최적화

- [ ] **Decorator 패턴**
  - 캐싱 레이어
  - 기능 확장

- [ ] **Factory 패턴**
  - 객체 생성 캡슐화
  - 복잡한 생성 로직

### 엔터프라이즈 개념
- [ ] 이벤트 소싱
- [ ] 분산 시스템 기초
- [ ] 마이크로서비스 아키텍처 개념

---

## 🧪 테스트 작성

### 기능별 테스트
- [ ] **사용자 인증 테스트**
  - RegisterUserUseCase.test.ts
  - LoginUseCase.test.ts

- [ ] **카테고리/태그 테스트**
  - CreateCategoryUseCase.test.ts
  - GetPostsByCategoryUseCase.test.ts
  - AddTagToPostUseCase.test.ts

- [ ] **검색 테스트**
  - SearchPostsUseCase.test.ts
  - SimpleSearchEngine.test.ts

- [ ] **페이징 테스트**
  - GetPostsWithPaginationUseCase.test.ts

- [ ] **도메인 이벤트 테스트**
  - EventDispatcher.test.ts
  - Event Handlers 테스트

- [ ] **캐싱 테스트**
  - CachedPostRepository.test.ts

- [ ] **E2E 테스트**
  - 전체 플로우 테스트

- [ ] **성능 테스트**
  - 대량 데이터 처리
  - 캐싱 효과 측정

---

## 🎯 완료 기준

### 필수 요구사항
- [ ] 모든 기능 구현 완료
- [ ] 모든 테스트 통과
- [ ] 테스트 커버리지 85% 이상
- [ ] `npm start` 실행 확인

### 코드 품질
- [ ] Clean Architecture 원칙 준수
- [ ] SOLID 원칙 준수
- [ ] 모든 Use Case 문서화
- [ ] 에러 처리 완벽

### 성능
- [ ] 대량 데이터 처리 가능
- [ ] 캐싱으로 성능 개선
- [ ] 메모리 누수 없음

---

## 📚 문서화

- [ ] **README.md 업데이트**
  - 모든 새 기능 설명
  - 사용 예시

- [ ] **FEATURES.md 작성**
  - 기능별 상세 설명
  - 사용법

- [ ] **API_DOCUMENTATION.md**
  - 모든 Use Case 문서화
  - Request/Response 형식

- [ ] **ADVANCED_PATTERNS.md**
  - 도메인 이벤트 설명
  - CQRS 패턴 설명
  - 캐싱 전략

- [ ] **ARCHITECTURE.md 업데이트**
  - 최종 아키텍처 다이어그램
  - 데이터 흐름

---

## 🏆 최종 프로젝트 완성!

### 축하합니다! 🎉
- [ ] 모든 단계 완료
- [ ] 함수형 → OOP → Clean Architecture 여정 완수
- [ ] 엔터프라이즈 수준의 아키텍처 이해

### 포트폴리오 준비
- [ ] GitHub에 코드 정리
- [ ] 각 단계별 README 작성
- [ ] 학습 과정 블로그 포스팅
- [ ] 아키텍처 다이어그램 작성

### 다음 학습 방향
- [ ] 다른 언어로 동일한 프로젝트 구현 (Java, Go, Python)
- [ ] 웹 API로 전환 (Express, NestJS)
- [ ] 데이터베이스 연동 (PostgreSQL, MongoDB)
- [ ] 프론트엔드 추가 (React, Vue)
- [ ] 마이크로서비스로 확장

---

**현재 단계**: Step 5 - 고급 기능 (최종 단계)
**학습 시간**: 7-10일
**난이도**: ⭐⭐⭐⭐⭐ (전문가)
**주요 개념**: 도메인 이벤트, CQRS, 캐싱, 실전 패턴, 엔터프라이즈 아키텍처

---

## 🎓 총 학습 여정 요약

```
Step 0: 기본 함수형 (1-2일)
  ↓
Step 1: 클래스 기반 (2-3일)
  ↓
Step 2: OOP + TypeScript (3-5일)
  ↓
Step 3: MVC 패턴 (2-3일)
  ↓
Step 4: Clean Architecture (5-7일)
  ↓
Step 5: 고급 기능 (7-10일)

총 학습 시간: 3-4주
```

**축하합니다! 소프트웨어 아키텍처 마스터 과정을 완수했습니다!** 🏆
