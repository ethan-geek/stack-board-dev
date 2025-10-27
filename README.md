# CLI Board - 소프트웨어 아키텍처 학습 프로젝트 🚀

단순한 CLI 게시판 애플리케이션을 통해 **함수형 프로그래밍부터 Clean Architecture까지** 소프트웨어 아키텍처의 진화 과정을 경험하는 학습 프로젝트입니다.

---

## 📚 프로젝트 개요

이 프로젝트는 6개의 단계로 구성되어 있으며, 각 단계는 **독립적인 폴더**로 관리됩니다.
각 폴더는 완전한 프로젝트로, 이전 단계를 건드리지 않고 새로운 단계를 시작할 수 있습니다.

### 🎯 학습 목표
- 다양한 아키텍처 패턴 이해 및 적용
- OOP 원칙과 SOLID 원칙 학습
- TypeScript 전문성 향상
- Clean Architecture 실전 경험
- 테스트 가능한 코드 작성 능력

---

## 📂 프로젝트 구조

```
/workspace/
│
├── 📄 MASTER_ROADMAP.md          # 전체 학습 로드맵 (필독!)
├── 📄 PROJECT_STRUCTURE.md       # 프로젝트 구조 상세 설명
├── 📄 IMPLEMENTATION_GUIDE.md    # 구현 가이드
├── 📄 BRANCH_CHECKLIST.md        # 구체크리스트 (참고용)
│
├── 📁 cli-board-step-0-basic/    # Step 0: 기본 함수형
├── 📁 cli-board-step-1-class/    # Step 1: 클래스 기반
├── 📁 cli-board-step-2-oop/      # Step 2: OOP + TypeScript
├── 📁 cli-board-step-3-mvc/      # Step 3: MVC 패턴
├── 📁 cli-board-step-4-clean/    # Step 4: Clean Architecture
└── 📁 cli-board-step-5-advanced/ # Step 5: 고급 기능
```

---

## 🗺️ 학습 경로

### 전체 흐름 (3-4주 과정)

```
Step 0: 기본 함수형 (1-2일) ⭐
  ↓
Step 1: 클래스 기반 (2-3일) ⭐⭐
  ↓
Step 2: OOP + TypeScript (3-5일) ⭐⭐⭐
  ↓
Step 3: MVC 패턴 (2-3일) ⭐⭐⭐
  ↓
Step 4: Clean Architecture (5-7일) ⭐⭐⭐⭐
  ↓
Step 5: 고급 기능 (7-10일) ⭐⭐⭐⭐⭐
```

### 단계별 핵심 내용

| 단계 | 주요 개념 | 파일 구조 |
|------|----------|----------|
| **Step 0** | 함수형, Node.js 기초 | 단일 파일 (index.js) |
| **Step 1** | 클래스, 의존성 주입, Jest | src/ 분리, tests/ |
| **Step 2** | OOP, SOLID, TypeScript | 인터페이스, 추상 클래스 |
| **Step 3** | MVC, async/await | models/, views/, controllers/ |
| **Step 4** | Clean Architecture, Use Cases | domain/, application/, adapters/, infrastructure/ |
| **Step 5** | 도메인 이벤트, CQRS, 캐싱 | 인증, 카테고리, 검색 등 |

---

## 🚀 빠른 시작

### 1. 첫 단계 시작
```bash
# Step 0로 이동
cd cli-board-step-0-basic

# TODO 확인
cat TODO.md

# README 읽기
cat README.md

# 프로그램 실행
npm start
```

### 2. 다음 단계로 이동
```bash
# 현재 단계 완료 후
cd ../cli-board-step-1-class

# 작업 목록 확인
cat TODO.md
```

### 3. 이전 단계와 비교
```bash
# 코드 차이 확인
diff -r cli-board-step-0-basic cli-board-step-1-class

# 특정 파일 비교
diff cli-board-step-0-basic/index.js cli-board-step-1-class/src/index.js
```

---

## 📖 각 단계 요약

### Step 0: 기본 함수형 프로그래밍
```
✅ Node.js 기본 모듈 (fs, path, readline)
✅ 함수형 스타일
✅ 기본 CRUD 기능
❌ 테스트 불가능
❌ 관심사 분리 부족
```

**다음 단계에서 개선**: 클래스로 분리, 테스트 추가

---

### Step 1: 클래스 기반 구조
```
✅ PostRepository (데이터 접근)
✅ PostService (비즈니스 로직)
✅ CLIInterface (UI)
✅ Jest 단위 테스트
✅ 의존성 주입
```

**다음 단계에서 개선**: TypeScript, OOP 원칙

---

### Step 2: OOP + TypeScript
```
✅ TypeScript 전환
✅ OOP 4대 원칙 (캡슐화, 상속, 다형성, 추상화)
✅ SOLID 원칙
✅ 디자인 패턴 (Strategy, Template Method, Adapter)
✅ 인터페이스와 추상 클래스
```

**다음 단계에서 개선**: MVC 패턴, async/await

---

### Step 3: MVC 패턴
```
✅ Model-View-Controller 분리
✅ async/await 전환
✅ ID 기반 데이터 관리 (UUID)
✅ 계층 간 명확한 책임
```

**다음 단계에서 개선**: Clean Architecture

---

### Step 4: Clean Architecture
```
✅ 4계층 구조 (Domain, Application, Adapters, Infrastructure)
✅ Use Case 패턴
✅ 의존성 역전 원칙
✅ DI Container
✅ 계층 간 완전한 분리
```

**다음 단계에서 개선**: 실전 기능 확장

---

### Step 5: 고급 기능
```
✅ 사용자 인증 시스템
✅ 카테고리 및 태그
✅ 검색 기능
✅ 도메인 이벤트
✅ CQRS 패턴
✅ 캐싱 레이어
✅ 로깅 시스템
```

**완성!** 🎉

---

## 📚 주요 문서

### 필수 문서
1. **[MASTER_ROADMAP.md](MASTER_ROADMAP.md)** ⭐
   - 전체 학습 로드맵
   - 각 단계별 상세 설명
   - 학습 방법 및 팁

2. **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)**
   - 프로젝트 구조 상세 설명
   - 각 폴더의 역할
   - 학습 진행 방법

3. **각 단계의 TODO.md**
   - 해당 단계에서 완료해야 할 작업
   - 체크리스트 형식

4. **각 단계의 README.md**
   - 단계별 개요 및 실행 방법
   - 핵심 개념 설명

### 참고 문서
- **[IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)**: 상세 구현 가이드
- **[BRANCH_CHECKLIST.md](BRANCH_CHECKLIST.md)**: 전체 체크리스트 (브랜치 기반 참고용)

---

## 💡 학습 방법

### ✅ 권장 방법

1. **순서대로 진행**
   - Step 0부터 차근차근
   - 각 단계를 완전히 이해한 후 다음으로

2. **TODO.md 활용**
   - 각 단계의 TODO.md를 체크리스트로 활용
   - 모든 항목 완료 후 다음 단계로

3. **코드 직접 작성**
   - 복사하지 말고 직접 타이핑
   - 왜 그렇게 작성하는지 생각

4. **테스트 작성**
   - 모든 기능에 테스트 작성
   - 테스트를 통해 동작 이해

5. **이전 코드와 비교**
   - diff 명령어로 변화 확인
   - 무엇이 왜 변경되었는지 이해

### ❌ 피해야 할 것

- ~~단계 건너뛰기~~: 기초가 중요합니다
- ~~코드만 복사~~: 이해 없는 복사는 의미 없음
- ~~테스트 생략~~: 테스트는 필수입니다
- ~~이론만 공부~~: 실습이 가장 중요합니다

---

## 🎯 학습 후 달성 가능한 능력

✨ **아키텍처 설계 능력**
- 다양한 아키텍처 패턴 이해
- 프로젝트 규모에 맞는 아키텍처 선택
- 확장 가능한 구조 설계

✨ **코드 품질 향상**
- SOLID 원칙 적용
- 디자인 패턴 활용
- 테스트 가능한 코드 작성

✨ **TypeScript 전문성**
- 타입 시스템 활용
- 인터페이스와 추상 클래스
- 제네릭 프로그래밍

✨ **엔터프라이즈 개발 경험**
- Clean Architecture 이해
- 도메인 주도 설계 (DDD) 기초
- CQRS 패턴
- 이벤트 기반 아키텍처

---

## 📖 참고 자료

### 추천 도서
- "Clean Architecture" - Robert C. Martin
- "Domain-Driven Design" - Eric Evans
- "Patterns of Enterprise Application Architecture" - Martin Fowler
- "Refactoring" - Martin Fowler

### 온라인 자료
- [Clean Architecture (Uncle Bob)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID 원칙](https://www.digitalocean.com/community/conceptual_articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design)
- [TypeScript 공식 문서](https://www.typescriptlang.org/docs/)

---

## 🤝 기여 및 피드백

이 프로젝트는 학습 목적으로 작성되었습니다.
개선 사항이나 피드백이 있다면 이슈를 통해 공유해주세요.

---

## 🏆 다음 단계

### 프로젝트 완료 후
1. **포트폴리오 작성**
   - GitHub에 코드 정리
   - 아키텍처 다이어그램 작성

2. **블로그 포스팅**
   - 학습 과정 공유
   - 각 아키텍처 패턴 설명

3. **추가 학습**
   - 다른 언어로 구현 (Java, Go, Python)
   - 웹 API로 전환 (NestJS, Express)
   - 데이터베이스 연동
   - 프론트엔드 추가
   - 마이크로서비스로 확장

---

## 🎓 시작하기

```bash
# 1. 전체 로드맵 읽기
cat MASTER_ROADMAP.md

# 2. Step 0으로 이동
cd cli-board-step-0-basic

# 3. TODO 확인
cat TODO.md

# 4. 시작!
npm start
```

---

**Happy Learning! 🚀**

함수형 → 클래스 → OOP → MVC → Clean Architecture의 여정을 시작하세요!
