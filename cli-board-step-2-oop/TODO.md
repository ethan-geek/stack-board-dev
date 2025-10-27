# Step 2: OOP + TypeScript - TODO

## 📚 이 단계의 목표
- TypeScript로 전환
- OOP 4대 원칙 적용 (캡슐화, 상속, 다형성, 추상화)
- SOLID 원칙 적용
- 디자인 패턴 활용

---

## ✅ 작업 체크리스트

### 1. TypeScript 프로젝트 설정
- [ ] **TypeScript 설치**
  ```bash
  npm install --save-dev typescript @types/node ts-node
  npm install --save-dev ts-jest @types/jest
  ```
- [ ] **tsconfig.json 작성**
- [ ] **jest.config.js 수정** (ts-jest preset)
- [ ] **package.json scripts 업데이트**

### 2. 도메인 모델 (캡슐화)
- [ ] **src/models/Post.ts 작성**
  - [ ] private 필드 선언
  - [ ] constructor 작성
  - [ ] getter 메서드
  - [ ] validateTitle() private 메서드
  - [ ] validateContent() private 메서드
  - [ ] matches(keyword) 검색 메서드
  - [ ] toJSON() 메서드
  - [ ] static fromJSON() 메서드

### 3. 인터페이스 정의 (추상화)
- [ ] **src/interfaces/IPostRepository.ts**
  - [ ] findAll(), findByTitle(), save(), update(), delete()
- [ ] **src/interfaces/IStorageAdapter.ts**
  - [ ] read<T>(), write<T>()

### 4. 추상 클래스 (상속)
- [ ] **src/repositories/BaseRepository.ts**
  - [ ] abstract class 정의
  - [ ] protected storageAdapter
  - [ ] readAll() 공통 메서드
  - [ ] writeAll() 공통 메서드
  - [ ] abstract findAll(), save()

### 5. Storage Adapters (다형성)
- [ ] **src/adapters/JsonStorageAdapter.ts**
  - [ ] IStorageAdapter<T> 구현
  - [ ] read(), write() 구현
- [ ] **src/adapters/InMemoryStorageAdapter.ts**
  - [ ] 메모리 기반 구현
  - [ ] clear() 테스트용 메서드

### 6. Repository 구현
- [ ] **src/repositories/PostRepository.ts**
  - [ ] BaseRepository 상속
  - [ ] IPostRepository 구현
  - [ ] 모든 CRUD 메서드 구현

### 7. Services
- [ ] **src/services/PostValidator.ts** (SRP)
  - [ ] validate() 메서드
  - [ ] validateUpdate() 메서드
  - [ ] ValidationResult 인터페이스

- [ ] **src/services/PostService.ts** (DIP)
  - [ ] constructor (repository, validator 주입)
  - [ ] createPost() - 검증 + 저장
  - [ ] getAllPosts()
  - [ ] updatePost()
  - [ ] deletePost()
  - [ ] searchPosts() - 새 기능!

### 8. Formatters (OCP)
- [ ] **src/formatters/PostFormatter.ts**
  - [ ] abstract format() 메서드
  - [ ] formatMultiple() 공통 메서드

- [ ] **SimplePostFormatter** 구현
- [ ] **DetailedPostFormatter** 구현

### 9. CLI
- [ ] **src/cli/CLIInterface.ts**
  - [ ] TypeScript로 전환
  - [ ] PostFormatter 의존성 추가
  - [ ] search 명령어 추가

### 10. 메인 파일
- [ ] **src/index.ts**
  - [ ] 모든 의존성 생성 (DI Container 패턴)
  - [ ] 타입 안정성 확보

---

## 📖 학습 과제

### TypeScript 학습
- [ ] 기본 타입 (string, number, boolean, etc.)
- [ ] 인터페이스 vs 타입
- [ ] 제네릭 <T>
- [ ] 접근 제어자 (private, protected, public)
- [ ] abstract 클래스와 메서드
- [ ] readonly 키워드

### OOP 4대 원칙 이해
- [ ] **캡슐화 (Encapsulation)**
  - private 필드로 데이터 보호
  - getter/setter로 접근 제어

- [ ] **상속 (Inheritance)**
  - BaseRepository 추상 클래스
  - extends 키워드

- [ ] **다형성 (Polymorphism)**
  - 인터페이스 구현
  - 동일한 인터페이스, 다른 구현

- [ ] **추상화 (Abstraction)**
  - 인터페이스로 계약 정의
  - 구현 세부사항 숨김

### SOLID 원칙 적용
- [ ] **S - Single Responsibility**
  - PostValidator는 검증만
  - PostRepository는 데이터 접근만

- [ ] **O - Open/Closed**
  - PostFormatter는 확장에 열려있음
  - 새 Formatter 추가 시 기존 코드 수정 불필요

- [ ] **L - Liskov Substitution**
  - SimpleFormatter와 DetailedFormatter는 교체 가능

- [ ] **I - Interface Segregation**
  - IStorageAdapter는 필요한 메서드만 포함

- [ ] **D - Dependency Inversion**
  - PostService는 구체적 Repository가 아닌 인터페이스에 의존

---

## 🧪 테스트 작성

### 모델 테스트
- [ ] **tests/models/Post.test.ts**
  - [ ] 생성자 테스트
  - [ ] 검증 로직 테스트
  - [ ] matches() 테스트
  - [ ] toJSON/fromJSON 테스트

### Services 테스트
- [ ] **tests/services/PostValidator.test.ts**
- [ ] **tests/services/PostService.test.ts**
  - [ ] 모든 메서드 테스트
  - [ ] searchPosts() 테스트

### Adapters 테스트
- [ ] **tests/adapters/JsonStorageAdapter.test.ts**
- [ ] **tests/adapters/InMemoryStorageAdapter.test.ts**

### Repository 테스트
- [ ] **tests/repositories/PostRepository.test.ts**

### Formatters 테스트
- [ ] **tests/formatters/PostFormatter.test.ts**

---

## 🎯 완료 기준

- [ ] `npm run build` 빌드 성공
- [ ] `npm start` 실행 확인
- [ ] `npm test` 모든 테스트 통과
- [ ] 테스트 커버리지 80% 이상
- [ ] 타입 에러 없음
- [ ] SOLID 원칙 준수 확인

---

## 🚀 다음 단계 준비

### Step 3: MVC 패턴
- Model-View-Controller 분리
- async/await 전환
- ID 기반 데이터 관리
- 계층 간 명확한 책임 분리

---

**현재 단계**: Step 2 - OOP + TypeScript
**학습 시간**: 3-5일
**난이도**: ⭐⭐⭐ (중급)
**주요 개념**: TypeScript, OOP 원칙, SOLID, 디자인 패턴
