# Step 0: 기본 함수형 프로그래밍

## 📚 개요

이것은 CLI Board 학습 프로젝트의 **첫 번째 단계**입니다.
Node.js 기본 모듈만을 사용하여 간단한 CLI 게시판을 함수형 스타일로 구현합니다.

---

## 🎯 학습 목표

- Node.js 기본 모듈 익히기 (fs, path, readline)
- 함수형 프로그래밍 스타일 이해
- 기본 CRUD 기능 구현
- 비동기 프로그래밍 기초

---

## 📁 프로젝트 구조

```
cli-board-step-0-basic/
├── index.js          # 모든 로직이 포함된 단일 파일
├── posts.json        # 데이터 저장 파일
├── package.json      # npm 설정
├── TODO.md           # 작업 체크리스트
└── README.md         # 이 파일
```

---

## 🚀 시작하기

### 1. 프로그램 실행
```bash
npm start
# 또는
node index.js
```

### 2. 사용 가능한 명령어

프로그램을 실행하면 다음 명령어를 사용할 수 있습니다:

- `add` - 새 게시글 추가
- `list` - 모든 게시글 목록 보기
- `update` - 게시글 수정
- `delete` - 게시글 삭제
- `help` - 도움말 보기
- `exit` - 프로그램 종료

---

## 💻 사용 예시

```bash
# 프로그램 실행
$ npm start

Welcome to CLI Board!

Commands:
  add    - Add a new post
  list   - List all posts
  update - Update a post
  delete - Delete a post
  help   - Show help message
  exit   - Exit the program

명령어를 입력하세요: add
제목을 입력하세요: 첫 번째 게시글
내용을 입력하세요: 안녕하세요!
새 게시글이 성공적으로 추가되었습니다!

명령어를 입력하세요: list
1. 제목: 첫 번째 게시글
   내용: 안녕하세요!

명령어를 입력하세요: exit
프로그램을 종료합니다.
```

---

## 📖 코드 구조 분석

### 주요 함수

| 함수 | 역할 | 위치 |
|------|------|------|
| `readPosts()` | posts.json에서 데이터 읽기 | index.js:12 |
| `writePosts(posts)` | posts.json에 데이터 쓰기 | index.js:28 |
| `addPost(rl)` | 새 게시글 추가 | index.js:36 |
| `listPosts()` | 게시글 목록 표시 | index.js:53 |
| `updatePost(rl)` | 게시글 수정 | index.js:69 |
| `deletePost(rl)` | 게시글 삭제 | index.js:94 |
| `showHelp()` | 도움말 표시 | index.js:109 |
| `question(rl, query)` | 사용자 입력 받기 | index.js:127 |
| `main()` | 메인 루프 | index.js:133 |

### 데이터 구조

**posts.json**
```json
[
  {
    "title": "첫 번째 게시글",
    "content": "안녕하세요!"
  },
  {
    "title": "두 번째 게시글",
    "content": "반갑습니다."
  }
]
```

---

## 🔍 핵심 개념

### 1. Node.js 기본 모듈

```javascript
const fs = require('fs');          // 파일 시스템
const path = require('path');      // 경로 처리
const readline = require('readline'); // CLI 입력
```

### 2. 파일 기반 데이터 관리

```javascript
// 읽기
function readPosts() {
  const data = fs.readFileSync(postsFilePath, 'utf8');
  return JSON.parse(data);
}

// 쓰기
function writePosts(posts) {
  fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2));
}
```

### 3. 비동기 사용자 입력

```javascript
function question(rl, query) {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

// 사용
const title = await question(rl, '제목을 입력하세요: ');
```

### 4. 에러 처리

```javascript
try {
  const data = fs.readFileSync(postsFilePath, 'utf8');
  return JSON.parse(data);
} catch (error) {
  if (error.code === 'ENOENT') {
    return []; // 파일이 없으면 빈 배열
  }
  throw error;
}
```

---

## ❌ 현재 구조의 문제점

### 1. 모든 코드가 한 파일에
- 170줄이 넘는 단일 파일
- 유지보수 어려움
- 코드 재사용 불가능

### 2. 관심사가 섞여있음
```javascript
async function addPost(rl) {
  // UI 로직
  const title = await question(rl, '제목을 입력하세요: ');

  // 비즈니스 로직
  const existingPost = posts.find(post => post.title === title);

  // 데이터 접근 로직
  writePosts(posts);
}
```

### 3. 테스트하기 어려움
- 함수들이 파일 시스템에 직접 의존
- readline에 직접 의존
- 단위 테스트 작성 불가능

### 4. 확장성 부족
- 새로운 기능 추가 시 복잡도 증가
- 다른 저장소로 변경 어려움 (DB 등)
- 다른 UI로 변경 어려움 (웹 등)

---

## ✅ Step 1에서 개선될 부분

### 관심사의 분리
```
현재: 모든 로직이 한 파일
  ↓
Step 1:
  PostRepository.js  → 데이터 접근만 담당
  PostService.js     → 비즈니스 로직만 담당
  CLIInterface.js    → UI만 담당
```

### 테스트 가능한 구조
```
현재: 테스트 불가능
  ↓
Step 1:
  - 각 클래스별 단위 테스트
  - 모킹을 통한 의존성 제거
  - Jest 테스트 프레임워크
```

### 의존성 주입
```
현재: 모든 것이 강하게 결합
  ↓
Step 1:
  const repository = new PostRepository('posts.json');
  const service = new PostService(repository);
  const cli = new CLIInterface(service);
```

---

## 📝 학습 과제

### 기본 과제
1. [ ] 모든 기능 직접 실행해보기
2. [ ] 각 함수의 역할 파악하기
3. [ ] 코드를 읽고 이해하기
4. [ ] 문제점 인식하기

### 심화 과제
1. [ ] 게시글에 작성 날짜 추가
2. [ ] 게시글 검색 기능 추가
3. [ ] 에러 처리 개선
4. [ ] 코드 주석 추가

---

## 🚀 다음 단계

### Step 1로 이동하기
```bash
cd ../cli-board-step-1-class
cat TODO.md
cat README.md
```

### Step 1에서 배울 내용
- **클래스 기반 구조**: 함수를 클래스로 그룹화
- **관심사의 분리**: Repository, Service, Interface 계층
- **의존성 주입**: 객체 간 결합도 감소
- **테스트 작성**: Jest를 이용한 단위 테스트

---

## 📚 참고 자료

### Node.js 공식 문서
- [File System (fs)](https://nodejs.org/api/fs.html)
- [Path](https://nodejs.org/api/path.html)
- [Readline](https://nodejs.org/api/readline.html)

### 추가 학습
- JavaScript Promises
- async/await
- JSON 데이터 형식

---

## 🎓 학습 정리

이 단계를 완료하면:

✅ Node.js 기본 모듈 사용법 습득
✅ 함수형 프로그래밍 스타일 이해
✅ 파일 기반 데이터 관리 경험
✅ CLI 프로그램 작성 능력
✅ 비동기 프로그래밍 기초

그리고 무엇보다 **현재 구조의 한계**를 명확히 인식하게 됩니다.
이것이 다음 단계로 나아가는 동기가 됩니다!

---

**현재 위치**: Step 0 - 기본 함수형 프로그래밍 ✅
**다음 단계**: Step 1 - 클래스 기반 구조 →
**학습 시간**: 1-2일
**난이도**: ⭐ (입문)
