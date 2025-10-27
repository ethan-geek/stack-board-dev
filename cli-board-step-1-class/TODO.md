# Step 1: 클래스 기반 구조 - TODO

## 📚 이 단계의 목표
- 함수를 클래스로 리팩토링
- 관심사의 분리 (Separation of Concerns)
- 의존성 주입 패턴 적용
- 테스트 코드 작성

---

## ✅ 작업 체크리스트

### 1. 프로젝트 구조 재구성
- [ ] **디렉토리 생성**
  ```bash
  mkdir -p src tests
  ```
- [ ] **package.json 생성**
  ```bash
  npm init -y
  ```
- [ ] **Jest 설치**
  ```bash
  npm install --save-dev jest
  ```
- [ ] **jest.config.js 작성**

### 2. PostRepository 클래스 작성
- [ ] **src/PostRepository.js 파일 생성**
- [ ] **클래스 정의**
  - [ ] constructor(filePath) 작성
  - [ ] findAll() 메서드 구현
  - [ ] findByTitle(title) 메서드 구현
  - [ ] save(post) 메서드 구현
  - [ ] update(oldTitle, newPost) 메서드 구현
  - [ ] delete(title) 메서드 구현
  - [ ] _writeToFile(posts) private 메서드 구현

- [ ] **JSDoc 주석 추가**
  - [ ] 각 메서드에 설명 주석
  - [ ] 매개변수 타입 명시
  - [ ] 반환값 타입 명시

### 3. PostService 클래스 작성
- [ ] **src/PostService.js 파일 생성**
- [ ] **클래스 정의**
  - [ ] constructor(repository) - DI 패턴
  - [ ] createPost(title, content) 구현
    - [ ] 유효성 검증 로직
    - [ ] 중복 체크 로직
    - [ ] 성공/실패 결과 반환
  - [ ] getAllPosts() 구현
  - [ ] updatePost(oldTitle, newTitle, newContent) 구현
    - [ ] 검증 로직
    - [ ] 중복 체크
  - [ ] deletePost(title) 구현

- [ ] **ServiceResult 인터페이스 사용**
  ```javascript
  {
    success: boolean,
    message: string
  }
  ```

### 4. CLIInterface 클래스 작성
- [ ] **src/CLIInterface.js 파일 생성**
- [ ] **클래스 정의**
  - [ ] constructor(postService) - DI 패턴
  - [ ] start() 메서드 - 메인 루프
  - [ ] _handleCommand(command) private 메서드
  - [ ] _handleAdd() 구현
  - [ ] _handleList() 구현
  - [ ] _handleUpdate() 구현
  - [ ] _handleDelete() 구현
  - [ ] _showHelp() 구현
  - [ ] _prompt(query) 구현

### 5. 메인 파일 작성
- [ ] **src/index.js 파일 생성**
- [ ] **의존성 주입 구조 작성**
  ```javascript
  const repository = new PostRepository('posts.json');
  const service = new PostService(repository);
  const cli = new CLIInterface(service);
  cli.start();
  ```

### 6. 테스트 작성

#### PostRepository 테스트
- [ ] **tests/PostRepository.test.js 생성**
- [ ] **fs 모듈 모킹**
- [ ] **findAll() 테스트**
  - [ ] 파일이 없을 때 빈 배열 반환
  - [ ] 파일이 있을 때 데이터 반환
- [ ] **findByTitle() 테스트**
  - [ ] 제목 일치 시 게시글 반환
  - [ ] 일치하지 않으면 undefined
- [ ] **save() 테스트**
  - [ ] 새 게시글 저장 확인
  - [ ] writeFileSync 호출 확인
- [ ] **update() 테스트**
  - [ ] 업데이트 성공 시 true
  - [ ] 없는 게시글은 false
- [ ] **delete() 테스트**
  - [ ] 삭제 성공 시 true
  - [ ] 없는 게시글은 false

#### PostService 테스트
- [ ] **tests/PostService.test.js 생성**
- [ ] **Repository 모킹**
- [ ] **createPost() 테스트**
  - [ ] 유효한 게시글 생성 성공
  - [ ] 빈 제목 시 실패
  - [ ] 빈 내용 시 실패
  - [ ] 중복 제목 시 실패
- [ ] **getAllPosts() 테스트**
- [ ] **updatePost() 테스트**
  - [ ] 업데이트 성공
  - [ ] 존재하지 않는 게시글 실패
  - [ ] 중복 제목으로 변경 실패
- [ ] **deletePost() 테스트**
  - [ ] 삭제 성공
  - [ ] 존재하지 않는 게시글 실패

#### CLIInterface 테스트 (선택사항)
- [ ] **tests/CLIInterface.test.js 생성**
- [ ] 입력/출력 모킹
- [ ] 각 명령어 핸들러 테스트

### 7. 설정 파일 작성

#### package.json scripts
- [ ] **scripts 섹션 추가**
  ```json
  {
    "start": "node src/index.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
  ```

#### jest.config.js
- [ ] **Jest 설정 파일 작성**
  ```javascript
  module.exports = {
    testEnvironment: 'node',
    coverageDirectory: 'coverage',
    collectCoverageFrom: ['src/**/*.js', '!src/index.js'],
    testMatch: ['**/tests/**/*.test.js']
  };
  ```

### 8. 문서화
- [ ] **README.md 작성**
  - [ ] 프로젝트 개요
  - [ ] 클래스 구조 설명
  - [ ] 의존성 주입 설명
  - [ ] 설치 및 실행 방법
  - [ ] 테스트 실행 방법

- [ ] **CONCEPTS.md 작성**
  - [ ] 클래스 vs 함수
  - [ ] 관심사의 분리
  - [ ] 의존성 주입 패턴
  - [ ] Repository 패턴
  - [ ] Service 계층
  - [ ] 단위 테스트 개념

---

## 📖 학습 과제

### 개념 이해하기
- [ ] **클래스 기반 프로그래밍**
  - [ ] 클래스 문법 (class, constructor)
  - [ ] 메서드 정의
  - [ ] this 키워드 이해
  - [ ] private 메서드 컨벤션 (_로 시작)

- [ ] **디자인 패턴**
  - [ ] **Repository 패턴**
    - 데이터 접근 로직을 캡슐화
    - 데이터 소스를 추상화
  - [ ] **Service 패턴**
    - 비즈니스 로직 집중
    - 여러 Repository 조율
  - [ ] **의존성 주입 (DI)**
    - 객체 간 결합도 감소
    - 테스트 용이성 증가

- [ ] **단위 테스트**
  - [ ] Jest 기본 사용법
  - [ ] describe, test, expect
  - [ ] 모킹(Mocking) 개념
  - [ ] jest.fn(), jest.mock()

### 실습 과제
- [ ] **코드 작성**
  - [ ] 각 클래스를 직접 타이핑
  - [ ] 주석을 읽고 이해
  - [ ] JSDoc 주석 작성 연습

- [ ] **테스트 작성**
  - [ ] 모든 메서드에 대한 테스트
  - [ ] 정상 케이스와 에러 케이스
  - [ ] 커버리지 80% 이상 목표

- [ ] **리팩토링 연습**
  - [ ] 함수형 코드를 클래스로 변환하는 과정 이해
  - [ ] 왜 이렇게 분리했는지 생각
  - [ ] 더 나은 구조 고민

---

## 🔍 코드 구조 분석

### 디렉토리 구조
```
cli-board-step-1-class/
├── src/
│   ├── PostRepository.js    # 데이터 접근 계층
│   ├── PostService.js        # 비즈니스 로직 계층
│   ├── CLIInterface.js       # UI 계층
│   └── index.js              # 진입점
├── tests/
│   ├── PostRepository.test.js
│   ├── PostService.test.js
│   └── CLIInterface.test.js
├── posts.json                # 데이터 파일
├── package.json
├── jest.config.js
├── TODO.md                   # 이 파일
├── README.md
└── CONCEPTS.md
```

### 계층 분리
```
┌─────────────────────┐
│   CLIInterface      │  ← UI 계층 (사용자 인터페이스)
│   (명령어 처리)      │
└──────────┬──────────┘
           │ 의존
┌──────────▼──────────┐
│   PostService       │  ← 비즈니스 로직 계층
│   (검증, 규칙)       │
└──────────┬──────────┘
           │ 의존
┌──────────▼──────────┐
│   PostRepository    │  ← 데이터 접근 계층
│   (CRUD 연산)        │
└─────────────────────┘
```

### 의존성 흐름
```
index.js
  → PostRepository 생성
  → PostService 생성 (Repository 주입)
  → CLIInterface 생성 (Service 주입)
  → CLI 시작
```

---

## 💡 학습 팁

### 1. Step 0와 비교하기
```bash
# 파일 구조 비교
tree ../cli-board-step-0-basic
tree .

# 코드 차이 확인
diff ../cli-board-step-0-basic/index.js src/index.js
```

### 2. 테스트 실행하기
```bash
# 전체 테스트 실행
npm test

# Watch 모드 (자동 재실행)
npm run test:watch

# 커버리지 확인
npm run test:coverage
```

### 3. 디버깅
```javascript
// 테스트에서 디버깅
test('should create post', () => {
  console.log('현재 mockRepository:', mockRepository);
  const result = service.createPost('Title', 'Content');
  console.log('결과:', result);
  expect(result.success).toBe(true);
});
```

### 4. 점진적 작업
1. 먼저 PostRepository만 작성하고 테스트
2. 다음 PostService 작성하고 테스트
3. 마지막으로 CLIInterface 작성

---

## 🎯 완료 기준

### 필수 요구사항
- [ ] 모든 클래스 작성 완료
- [ ] 모든 기능 동작 (`npm start`로 확인)
- [ ] 모든 테스트 통과 (`npm test`)
- [ ] 테스트 커버리지 80% 이상

### 코드 품질
- [ ] 각 클래스가 하나의 책임만 가짐
- [ ] 의존성 주입 패턴 적용
- [ ] JSDoc 주석 작성
- [ ] 변수명, 함수명이 명확함

### 문서화
- [ ] README.md 작성
- [ ] CONCEPTS.md에 학습 내용 정리
- [ ] 주요 개념 이해 및 설명 가능

---

## 🚀 다음 단계 준비

### Step 2 미리보기
- **TypeScript 전환**
  - 타입 안정성
  - 인터페이스와 타입
  - 컴파일 타임 에러 체크

- **OOP 원칙 적용**
  - 캡슐화 (private, protected)
  - 상속 (추상 클래스)
  - 다형성 (인터페이스 구현)
  - 추상화

- **SOLID 원칙**
  - Single Responsibility Principle
  - Open/Closed Principle
  - Liskov Substitution Principle
  - Interface Segregation Principle
  - Dependency Inversion Principle

### 사전 학습 추천
- [ ] TypeScript 기본 문법
- [ ] 인터페이스와 타입 차이
- [ ] 추상 클래스 개념
- [ ] SOLID 원칙 개요

---

## ✨ 완료 후 할 일

### Step 1 완료!
```bash
# 변경사항 확인
git status

# 커밋 (선택사항)
git add .
git commit -m "완료: Step 1 - 클래스 기반 구조"

# 다음 단계로
cd ../cli-board-step-2-oop
cat TODO.md
```

### 회고
- [ ] 무엇을 배웠는가?
- [ ] 어려웠던 점은?
- [ ] Step 0와 비교해 개선된 점은?
- [ ] 아직 부족한 점은?

---

**현재 단계**: Step 1 - 클래스 기반 구조
**이전 단계**: Step 0 - 기본 함수형 프로그래밍 ←
**다음 단계**: Step 2 - OOP + TypeScript →

학습 시간: 2-3일
난이도: ⭐⭐ (초급)
주요 개념: 클래스, 의존성 주입, Repository 패턴, 단위 테스트
