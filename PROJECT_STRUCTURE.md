# CLI Board 학습 프로젝트 구조

## 프로젝트 개요

이 프로젝트는 **폴더 기반**으로 각 아키텍처 단계를 독립적으로 학습할 수 있도록 구성되어 있습니다.
각 폴더는 완전히 독립적인 프로젝트로, 이전 단계를 건드리지 않고 새로운 단계를 시작할 수 있습니다.

## 디렉토리 구조

```
/workspace/
│
├── 📄 MASTER_ROADMAP.md              # 전체 학습 로드맵
├── 📄 PROJECT_STRUCTURE.md           # 이 파일 - 프로젝트 구조 설명
├── 📄 LEARNING_GUIDE.md              # 학습 가이드 및 팁
│
├── 📁 cli-board-step-0-basic/        # Step 0: 기본 함수형 프로그래밍
│   ├── TODO.md                        # 이 단계에서 해야 할 작업
│   ├── README.md                      # 단계별 설명
│   ├── CONCEPTS.md                    # 학습 개념 정리
│   ├── index.js
│   ├── posts.json
│   └── package.json
│
├── 📁 cli-board-step-1-class/        # Step 1: 클래스 기반 구조
│   ├── TODO.md                        # 체크리스트
│   ├── README.md                      # 단계 설명
│   ├── CONCEPTS.md                    # OOP 기초 개념
│   ├── CHECKLIST.md                   # 상세 체크리스트
│   ├── src/
│   │   ├── PostRepository.js
│   │   ├── PostService.js
│   │   ├── CLIInterface.js
│   │   └── index.js
│   ├── tests/
│   ├── package.json
│   └── jest.config.js
│
├── 📁 cli-board-step-2-oop/          # Step 2: OOP + TypeScript
│   ├── TODO.md
│   ├── README.md
│   ├── CONCEPTS.md                    # SOLID 원칙 설명
│   ├── CHECKLIST.md
│   ├── src/
│   │   ├── models/
│   │   ├── interfaces/
│   │   ├── repositories/
│   │   ├── services/
│   │   ├── adapters/
│   │   ├── formatters/
│   │   ├── cli/
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   ├── tsconfig.json
│   └── jest.config.js
│
├── 📁 cli-board-step-3-mvc/          # Step 3: MVC 패턴
│   ├── TODO.md
│   ├── README.md
│   ├── CONCEPTS.md                    # MVC 패턴 설명
│   ├── CHECKLIST.md
│   ├── src/
│   │   ├── models/
│   │   ├── views/
│   │   ├── controllers/
│   │   ├── repositories/
│   │   ├── utils/
│   │   └── index.ts
│   ├── tests/
│   └── package.json
│
├── 📁 cli-board-step-4-clean/        # Step 4: Clean Architecture
│   ├── TODO.md
│   ├── README.md
│   ├── CONCEPTS.md                    # Clean Architecture 개념
│   ├── ARCHITECTURE.md                # 아키텍처 상세 설명
│   ├── CHECKLIST.md
│   ├── src/
│   │   ├── domain/                    # 엔티티 계층
│   │   ├── application/               # 응용 계층 (Use Cases)
│   │   ├── adapters/                  # 어댑터 계층
│   │   ├── infrastructure/            # 외부 계층
│   │   └── index.ts
│   ├── tests/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── adapters/
│   │   └── infrastructure/
│   └── package.json
│
└── 📁 cli-board-step-5-advanced/     # Step 5: 고급 기능
    ├── TODO.md
    ├── README.md
    ├── CONCEPTS.md                    # 도메인 이벤트, CQRS 등
    ├── FEATURES.md                    # 새로운 기능 설명
    ├── ARCHITECTURE.md
    ├── CHECKLIST.md
    ├── src/
    │   ├── domain/
    │   │   ├── entities/
    │   │   ├── events/
    │   │   └── value-objects/
    │   ├── application/
    │   │   ├── use-cases/
    │   │   ├── dto/
    │   │   ├── interfaces/
    │   │   └── services/
    │   ├── adapters/
    │   ├── infrastructure/
    │   └── index.ts
    ├── tests/
    ├── data/                          # 데이터 파일들
    └── package.json
```

## 각 폴더의 파일 설명

### 공통 파일

모든 단계 폴더에는 다음 파일들이 포함됩니다:

| 파일 | 설명 |
|------|------|
| **TODO.md** | 이 단계에서 완료해야 할 작업 목록 (체크박스 포함) |
| **README.md** | 단계별 개요, 실행 방법, 주요 변경사항 |
| **CONCEPTS.md** | 해당 단계에서 학습하는 핵심 개념 설명 |
| **CHECKLIST.md** | 상세한 작업 체크리스트 |
| **package.json** | npm 설정 파일 |

### Step별 특수 파일

| 단계 | 추가 파일 | 설명 |
|------|----------|------|
| Step 1 | jest.config.js | Jest 테스트 설정 |
| Step 2+ | tsconfig.json | TypeScript 설정 |
| Step 4-5 | ARCHITECTURE.md | 아키텍처 상세 설명 |
| Step 5 | FEATURES.md | 고급 기능 설명 |

## 학습 진행 방법

### 1. 순서대로 학습
```bash
# Step 0부터 시작
cd cli-board-step-0-basic
cat TODO.md              # 작업 목록 확인
cat README.md            # 단계 설명 읽기
npm install
npm start

# 다음 단계로 이동
cd ../cli-board-step-1-class
cat TODO.md              # 새로운 작업 목록
```

### 2. 이전 단계와 비교
```bash
# 코드 차이 확인
diff -r cli-board-step-0-basic cli-board-step-1-class

# 특정 파일 비교
diff cli-board-step-0-basic/index.js cli-board-step-1-class/src/index.js
```

### 3. Git으로 각 단계 관리 (선택사항)
```bash
# 각 단계를 완료할 때마다 커밋
cd cli-board-step-1-class
git add .
git commit -m "완료: Step 1 - 클래스 기반 구조"
```

## 각 단계 요약

### Step 0: 기본 함수형 프로그래밍
- **목표**: Node.js 기초, 함수형 프로그래밍
- **예상 시간**: 1-2일
- **핵심**: 단순성, 직관성

### Step 1: 클래스 기반 구조
- **목표**: 클래스 도입, 관심사 분리, 테스트
- **예상 시간**: 2-3일
- **핵심**: OOP 기초, 의존성 주입

### Step 2: OOP + TypeScript
- **목표**: OOP 원칙, SOLID, TypeScript
- **예상 시간**: 3-5일
- **핵심**: 타입 안정성, 디자인 패턴

### Step 3: MVC 패턴
- **목표**: MVC 패턴, 계층 분리
- **예상 시간**: 2-3일
- **핵심**: Model-View-Controller

### Step 4: Clean Architecture
- **목표**: Clean Architecture, Use Cases
- **예상 시간**: 5-7일
- **핵심**: 의존성 역전, 계층 분리

### Step 5: 고급 기능
- **목표**: 실전 패턴, 확장 기능
- **예상 시간**: 7-10일
- **핵심**: 도메인 이벤트, CQRS, 캐싱

## 학습 팁

### ✅ 권장 사항

1. **한 번에 한 단계씩**
   - 각 단계를 완전히 이해한 후 다음으로 이동
   - TODO.md의 모든 항목을 완료

2. **이전 코드와 비교**
   - 각 단계의 변화를 명확히 이해
   - 왜 이렇게 변경되었는지 생각

3. **테스트 작성**
   - 모든 기능에 대한 테스트 작성
   - 테스트를 통해 리팩토링 안정성 확보

4. **문서 작성**
   - 각 단계에서 배운 내용을 CONCEPTS.md에 정리
   - 나만의 학습 노트 작성

### ❌ 피해야 할 것

1. **단계 건너뛰기**
   - 기초가 중요합니다
   - 순서대로 진행하세요

2. **코드만 복사**
   - 직접 타이핑하며 이해하세요
   - 왜 그렇게 작성되었는지 이해

3. **테스트 생략**
   - 테스트는 학습의 일부입니다
   - 테스트를 통해 동작을 이해

## 프로젝트 초기화

### 첫 시작
```bash
# 현재 위치 확인
pwd  # /workspace

# 전체 구조 확인
ls -la

# Step 0부터 시작
cd cli-board-step-0-basic
npm install
npm start
```

### 새 단계 시작
```bash
# 이전 단계 완료 후
cd ../cli-board-step-X-name

# 의존성 설치
npm install

# TODO 확인
cat TODO.md

# 작업 시작!
```

## 도움말

### 명령어 모음
```bash
# 전체 프로젝트 구조 보기
tree -L 2 /workspace

# 각 단계의 TODO 한 번에 보기
for dir in cli-board-step-*; do
  echo "=== $dir ==="
  cat "$dir/TODO.md"
  echo ""
done

# 모든 단계에서 테스트 실행
for dir in cli-board-step-*; do
  cd "$dir"
  npm test
  cd ..
done
```

### 문제 해결
- 각 단계의 README.md 참조
- CONCEPTS.md에서 개념 확인
- /workspace/MASTER_ROADMAP.md에서 전체 흐름 파악

---

**시작하기**: `cd cli-board-step-0-basic && cat TODO.md`
