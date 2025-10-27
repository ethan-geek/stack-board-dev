# CLI Board 아키텍처 발전 로드맵

## 프로젝트 개요

이 프로젝트는 단순한 CLI 게시판 애플리케이션을 다양한 소프트웨어 아키텍처 패턴을 적용하여 점진적으로 발전시키는 학습 프로젝트입니다. 각 브랜치는 특정 아키텍처 단계를 나타내며, 코드의 진화 과정을 보여줍니다.

## 전체 학습 경로

```
main (함수형 프로그래밍)
  ↓
step-1-class-refactor (클래스 도입)
  ↓
step-2-oop-principles (OOP + TypeScript)
  ↓
step-3-mvc-pattern (MVC 패턴)
  ↓
step-4-clean-architecture (Clean Architecture)
  ↓
step-5-advanced-features (고급 기능)
```

---

## Branch: `main` (현재 상태)

### 목표
- 순수 함수형 프로그래밍 스타일
- Node.js 기본 모듈만 사용 (fs, path, readline)
- CRUD 기본 기능 구현

### 현재 구조
```
cli-board/
├── index.js          # 모든 로직이 포함된 단일 파일
├── posts.json        # 데이터 저장소
├── package.json
└── README.md
```

### 주요 특징
- ✅ 단순한 함수 기반 구조
- ✅ 직관적인 코드 흐름
- ❌ 관심사 분리 부족
- ❌ 테스트 어려움
- ❌ 확장성 제한

### 학습 포인트
- Node.js 기본 모듈 사용법
- 비동기 프로그래밍 (readline, fs)
- JSON 파일 기반 데이터 관리

---

## Branch: `step-1-class-refactor`

### 목표
- 함수를 클래스로 리팩토링
- 관심사 분리 시작
- 테스트 코드 도입
- **JavaScript 유지**

### 변경 사항

#### 1. 클래스 기반 구조로 전환
```javascript
// Before (함수형)
function readPosts() { /* ... */ }
function writePosts(posts) { /* ... */ }

// After (클래스형)
class PostRepository {
  readPosts() { /* ... */ }
  writePosts(posts) { /* ... */ }
}
```

#### 2. 책임 분리
- **PostRepository**: 데이터 영속성 담당
- **PostService**: 비즈니스 로직 담당
- **CLIInterface**: 사용자 인터페이스 담당

#### 3. 디렉토리 구조
```
cli-board/
├── src/
│   ├── PostRepository.js    # 데이터 접근 계층
│   ├── PostService.js        # 비즈니스 로직 계층
│   ├── CLIInterface.js       # UI 계층
│   └── index.js              # 진입점
├── tests/
│   ├── PostRepository.test.js
│   ├── PostService.test.js
│   └── CLIInterface.test.js
├── posts.json
├── package.json
└── README.md
```

#### 4. 테스트 도입
```json
// package.json
{
  "scripts": {
    "start": "node src/index.js",
    "test": "jest"
  },
  "devDependencies": {
    "jest": "^29.0.0"
  }
}
```

### 학습 포인트
- 클래스와 객체 개념
- 단일 책임 원칙 (SRP) 이해
- 의존성 주입 기초
- 단위 테스트 작성법

### 체크리스트
- [ ] PostRepository 클래스 구현
- [ ] PostService 클래스 구현
- [ ] CLIInterface 클래스 구현
- [ ] 각 클래스별 단위 테스트 작성
- [ ] Jest 설정 및 테스트 실행
- [ ] README 업데이트 (아키텍처 설명)

---

## Branch: `step-2-oop-principles`

### 목표
- OOP 4대 원칙 적용 (캡슐화, 상속, 다형성, 추상화)
- **TypeScript 전환**
- 인터페이스와 추상 클래스 활용
- SOLID 원칙 적용

### 변경 사항

#### 1. TypeScript 전환
```typescript
// PostRepository.ts
interface IPostRepository {
  findAll(): Post[];
  findByTitle(title: string): Post | undefined;
  save(post: Post): void;
  delete(title: string): boolean;
}

class JsonPostRepository implements IPostRepository {
  // 구현
}
```

#### 2. OOP 원칙 적용

**캡슐화 (Encapsulation)**
```typescript
class Post {
  private _title: string;
  private _content: string;
  private _createdAt: Date;

  constructor(title: string, content: string) {
    this._title = title;
    this._content = content;
    this._createdAt = new Date();
  }

  get title(): string { return this._title; }
  get content(): string { return this._content; }

  update(title: string, content: string): void {
    this._title = title;
    this._content = content;
  }
}
```

**추상화 (Abstraction)**
```typescript
abstract class BaseRepository<T> {
  protected abstract filePath: string;

  abstract findAll(): T[];
  abstract save(item: T): void;

  protected readFromFile(): T[] {
    // 공통 파일 읽기 로직
  }

  protected writeToFile(items: T[]): void {
    // 공통 파일 쓰기 로직
  }
}

class PostRepository extends BaseRepository<Post> {
  protected filePath = 'posts.json';

  findAll(): Post[] {
    return this.readFromFile();
  }

  save(post: Post): void {
    const posts = this.findAll();
    posts.push(post);
    this.writeToFile(posts);
  }
}
```

**다형성 (Polymorphism)**
```typescript
interface IStorageAdapter {
  read(): any;
  write(data: any): void;
}

class JsonStorageAdapter implements IStorageAdapter {
  read() { /* JSON 파일 읽기 */ }
  write(data: any) { /* JSON 파일 쓰기 */ }
}

class InMemoryStorageAdapter implements IStorageAdapter {
  private data: any = [];

  read() { return this.data; }
  write(data: any) { this.data = data; }
}
```

#### 3. SOLID 원칙 적용

**S - Single Responsibility Principle**
```typescript
class PostValidator {
  validate(post: Post): ValidationResult {
    // 검증 로직만 담당
  }
}

class PostRepository {
  // 영속성만 담당
}
```

**O - Open/Closed Principle**
```typescript
abstract class PostFormatter {
  abstract format(post: Post): string;
}

class SimplePostFormatter extends PostFormatter {
  format(post: Post): string {
    return `${post.title}: ${post.content}`;
  }
}

class DetailedPostFormatter extends PostFormatter {
  format(post: Post): string {
    return `Title: ${post.title}\nContent: ${post.content}\nDate: ${post.createdAt}`;
  }
}
```

**L - Liskov Substitution Principle**
```typescript
// 부모 클래스를 자식 클래스로 대체해도 동작해야 함
function displayPosts(formatter: PostFormatter, posts: Post[]) {
  posts.forEach(post => console.log(formatter.format(post)));
}

// 어떤 Formatter든 사용 가능
displayPosts(new SimplePostFormatter(), posts);
displayPosts(new DetailedPostFormatter(), posts);
```

**I - Interface Segregation Principle**
```typescript
// Bad
interface IPostOperations {
  create(): void;
  read(): void;
  update(): void;
  delete(): void;
  export(): void;
  import(): void;
}

// Good
interface IPostReader {
  read(): Post[];
}

interface IPostWriter {
  create(post: Post): void;
  update(post: Post): void;
  delete(title: string): void;
}

interface IPostExporter {
  export(): void;
}
```

**D - Dependency Inversion Principle**
```typescript
// 구체적인 구현이 아닌 인터페이스에 의존
class PostService {
  constructor(
    private repository: IPostRepository,
    private validator: IPostValidator
  ) {}

  createPost(title: string, content: string): void {
    const post = new Post(title, content);
    if (this.validator.validate(post).isValid) {
      this.repository.save(post);
    }
  }
}
```

#### 4. 디렉토리 구조
```
cli-board/
├── src/
│   ├── models/
│   │   └── Post.ts
│   ├── repositories/
│   │   ├── IPostRepository.ts
│   │   ├── BaseRepository.ts
│   │   └── JsonPostRepository.ts
│   ├── services/
│   │   ├── PostService.ts
│   │   └── PostValidator.ts
│   ├── adapters/
│   │   ├── IStorageAdapter.ts
│   │   ├── JsonStorageAdapter.ts
│   │   └── InMemoryStorageAdapter.ts
│   ├── formatters/
│   │   ├── PostFormatter.ts
│   │   ├── SimplePostFormatter.ts
│   │   └── DetailedPostFormatter.ts
│   ├── ui/
│   │   └── CLIInterface.ts
│   └── index.ts
├── tests/
│   ├── models/
│   ├── repositories/
│   ├── services/
│   └── adapters/
├── tsconfig.json
├── package.json
└── README.md
```

#### 5. TypeScript 설정
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "tests"]
}
```

```json
// package.json scripts
{
  "scripts": {
    "build": "tsc",
    "start": "npm run build && node dist/index.js",
    "dev": "ts-node src/index.ts",
    "test": "jest"
  }
}
```

### 학습 포인트
- TypeScript 기본 문법 및 타입 시스템
- 인터페이스와 추상 클래스 차이
- OOP 4대 원칙 실전 적용
- SOLID 원칙 이해와 적용
- 디자인 패턴 기초 (Strategy, Template Method)

### 체크리스트
- [ ] TypeScript 프로젝트 설정
- [ ] Post 도메인 모델 작성
- [ ] 인터페이스 정의 (IPostRepository, IStorageAdapter, etc.)
- [ ] 추상 클래스 구현 (BaseRepository, PostFormatter)
- [ ] SOLID 원칙 적용한 리팩토링
- [ ] 모든 클래스 TypeScript로 전환
- [ ] 타입 안정성 테스트
- [ ] Jest + ts-jest 설정
- [ ] 전체 테스트 커버리지 80% 이상

---

## Branch: `step-3-mvc-pattern`

### 목표
- MVC (Model-View-Controller) 패턴 적용
- 명확한 계층 분리
- 컨트롤러 기반 요청 처리

### 변경 사항

#### 1. MVC 구조 구현

**Model 계층**
```typescript
// src/models/Post.ts
export class Post {
  constructor(
    public readonly id: string,
    public title: string,
    public content: string,
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  update(title: string, content: string): void {
    this.title = title;
    this.content = content;
    this.updatedAt = new Date();
  }
}

// src/models/PostRepository.ts
export interface IPostRepository {
  findAll(): Promise<Post[]>;
  findById(id: string): Promise<Post | null>;
  create(post: Post): Promise<void>;
  update(post: Post): Promise<void>;
  delete(id: string): Promise<void>;
}
```

**View 계층**
```typescript
// src/views/PostView.ts
export class PostView {
  displayWelcome(): void {
    console.log('=== CLI Board ===');
  }

  displayMenu(): void {
    console.log('\nCommands: add | list | update | delete | help | exit');
  }

  displayPost(post: Post): void {
    console.log(`\n${post.id}. ${post.title}`);
    console.log(`   ${post.content}`);
    console.log(`   Created: ${post.createdAt.toLocaleString()}`);
  }

  displayPosts(posts: Post[]): void {
    if (posts.length === 0) {
      console.log('No posts found.');
      return;
    }
    posts.forEach(post => this.displayPost(post));
  }

  displayError(message: string): void {
    console.error(`Error: ${message}`);
  }

  displaySuccess(message: string): void {
    console.log(`Success: ${message}`);
  }
}
```

**Controller 계층**
```typescript
// src/controllers/PostController.ts
export class PostController {
  constructor(
    private repository: IPostRepository,
    private view: PostView,
    private inputHandler: InputHandler
  ) {}

  async handleAddPost(): Promise<void> {
    try {
      const title = await this.inputHandler.prompt('Enter title: ');
      const content = await this.inputHandler.prompt('Enter content: ');

      const existingPost = await this.repository.findByTitle(title);
      if (existingPost) {
        this.view.displayError('Post with this title already exists');
        return;
      }

      const post = new Post(generateId(), title, content);
      await this.repository.create(post);
      this.view.displaySuccess('Post created successfully');
    } catch (error) {
      this.view.displayError(error.message);
    }
  }

  async handleListPosts(): Promise<void> {
    try {
      const posts = await this.repository.findAll();
      this.view.displayPosts(posts);
    } catch (error) {
      this.view.displayError(error.message);
    }
  }

  async handleUpdatePost(): Promise<void> {
    try {
      const id = await this.inputHandler.prompt('Enter post ID: ');
      const post = await this.repository.findById(id);

      if (!post) {
        this.view.displayError('Post not found');
        return;
      }

      const title = await this.inputHandler.prompt('Enter new title: ');
      const content = await this.inputHandler.prompt('Enter new content: ');

      post.update(title, content);
      await this.repository.update(post);
      this.view.displaySuccess('Post updated successfully');
    } catch (error) {
      this.view.displayError(error.message);
    }
  }

  async handleDeletePost(): Promise<void> {
    try {
      const id = await this.inputHandler.prompt('Enter post ID: ');
      const post = await this.repository.findById(id);

      if (!post) {
        this.view.displayError('Post not found');
        return;
      }

      await this.repository.delete(id);
      this.view.displaySuccess('Post deleted successfully');
    } catch (error) {
      this.view.displayError(error.message);
    }
  }
}
```

**Application Entry Point**
```typescript
// src/index.ts
import { PostController } from './controllers/PostController';
import { JsonPostRepository } from './repositories/JsonPostRepository';
import { PostView } from './views/PostView';
import { InputHandler } from './utils/InputHandler';

async function main() {
  const repository = new JsonPostRepository('posts.json');
  const view = new PostView();
  const inputHandler = new InputHandler();
  const controller = new PostController(repository, view, inputHandler);

  view.displayWelcome();

  while (true) {
    view.displayMenu();
    const command = await inputHandler.prompt('Enter command: ');

    switch (command.trim().toLowerCase()) {
      case 'add':
        await controller.handleAddPost();
        break;
      case 'list':
        await controller.handleListPosts();
        break;
      case 'update':
        await controller.handleUpdatePost();
        break;
      case 'delete':
        await controller.handleDeletePost();
        break;
      case 'help':
        view.displayMenu();
        break;
      case 'exit':
        process.exit(0);
      default:
        view.displayError('Unknown command');
    }
  }
}

main();
```

#### 2. 디렉토리 구조
```
cli-board/
├── src/
│   ├── models/
│   │   ├── Post.ts
│   │   └── IPostRepository.ts
│   ├── views/
│   │   └── PostView.ts
│   ├── controllers/
│   │   └── PostController.ts
│   ├── repositories/
│   │   ├── JsonPostRepository.ts
│   │   └── InMemoryPostRepository.ts
│   ├── utils/
│   │   ├── InputHandler.ts
│   │   └── IdGenerator.ts
│   └── index.ts
├── tests/
│   ├── models/
│   ├── views/
│   ├── controllers/
│   └── repositories/
├── dist/               # 컴파일된 JavaScript
├── tsconfig.json
├── package.json
└── README.md
```

### 학습 포인트
- MVC 패턴의 각 계층 역할 이해
- 관심사의 명확한 분리
- 의존성 주입 패턴
- 비동기 프로그래밍 (async/await)
- 입력 처리 추상화

### 체크리스트
- [ ] Model 계층 구현 (Post, IPostRepository)
- [ ] View 계층 구현 (PostView)
- [ ] Controller 계층 구현 (PostController)
- [ ] InputHandler 유틸리티 작성
- [ ] 각 계층별 단위 테스트
- [ ] 통합 테스트 작성
- [ ] 에러 처리 개선
- [ ] README에 MVC 패턴 설명 추가

---

## Branch: `step-4-clean-architecture`

### 목표
- Clean Architecture 적용
- 의존성 방향 규칙 준수 (내부 → 외부)
- 도메인 중심 설계
- 테스트 가능성 극대화

### Clean Architecture 계층 구조

```
┌──────────────────────────────────────────┐
│     Frameworks & Drivers (외부 계층)      │
│  (CLI, File System, Database, etc.)      │
└──────────────────────────────────────────┘
              ↓ 의존성
┌──────────────────────────────────────────┐
│   Interface Adapters (어댑터 계층)        │
│  (Controllers, Presenters, Gateways)     │
└──────────────────────────────────────────┘
              ↓ 의존성
┌──────────────────────────────────────────┐
│    Use Cases (응용 계층)                  │
│  (Application Business Rules)            │
└──────────────────────────────────────────┘
              ↓ 의존성
┌──────────────────────────────────────────┐
│      Entities (엔티티 계층)               │
│  (Enterprise Business Rules)             │
└──────────────────────────────────────────┘
```

### 변경 사항

#### 1. Entities (엔티티 계층) - 가장 내부

```typescript
// src/domain/entities/Post.ts
export class Post {
  private constructor(
    private readonly _id: string,
    private _title: string,
    private _content: string,
    private readonly _createdAt: Date,
    private _updatedAt: Date
  ) {
    this.validate();
  }

  static create(title: string, content: string): Post {
    const id = crypto.randomUUID();
    const now = new Date();
    return new Post(id, title, content, now, now);
  }

  static reconstitute(
    id: string,
    title: string,
    content: string,
    createdAt: Date,
    updatedAt: Date
  ): Post {
    return new Post(id, title, content, createdAt, updatedAt);
  }

  update(title: string, content: string): void {
    this._title = title;
    this._content = content;
    this._updatedAt = new Date();
    this.validate();
  }

  private validate(): void {
    if (!this._title || this._title.trim().length === 0) {
      throw new Error('Title cannot be empty');
    }
    if (!this._content || this._content.trim().length === 0) {
      throw new Error('Content cannot be empty');
    }
    if (this._title.length > 100) {
      throw new Error('Title cannot exceed 100 characters');
    }
  }

  get id(): string { return this._id; }
  get title(): string { return this._title; }
  get content(): string { return this._content; }
  get createdAt(): Date { return this._createdAt; }
  get updatedAt(): Date { return this._updatedAt; }
}
```

#### 2. Use Cases (응용 계층)

```typescript
// src/application/use-cases/CreatePostUseCase.ts
export interface CreatePostRequest {
  title: string;
  content: string;
}

export interface CreatePostResponse {
  success: boolean;
  postId?: string;
  error?: string;
}

export interface IPostRepository {
  save(post: Post): Promise<void>;
  findByTitle(title: string): Promise<Post | null>;
}

export class CreatePostUseCase {
  constructor(private postRepository: IPostRepository) {}

  async execute(request: CreatePostRequest): Promise<CreatePostResponse> {
    try {
      // 비즈니스 규칙: 동일한 제목의 게시글이 존재하면 안됨
      const existingPost = await this.postRepository.findByTitle(request.title);
      if (existingPost) {
        return {
          success: false,
          error: 'A post with this title already exists'
        };
      }

      // 엔티티 생성 (비즈니스 로직은 엔티티 내부에)
      const post = Post.create(request.title, request.content);

      // 저장
      await this.postRepository.save(post);

      return {
        success: true,
        postId: post.id
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}
```

```typescript
// src/application/use-cases/GetAllPostsUseCase.ts
export interface GetAllPostsResponse {
  posts: Post[];
}

export class GetAllPostsUseCase {
  constructor(private postRepository: IPostRepository) {}

  async execute(): Promise<GetAllPostsResponse> {
    const posts = await this.postRepository.findAll();
    return { posts };
  }
}
```

```typescript
// src/application/use-cases/UpdatePostUseCase.ts
export interface UpdatePostRequest {
  id: string;
  title: string;
  content: string;
}

export interface UpdatePostResponse {
  success: boolean;
  error?: string;
}

export class UpdatePostUseCase {
  constructor(private postRepository: IPostRepository) {}

  async execute(request: UpdatePostRequest): Promise<UpdatePostResponse> {
    try {
      const post = await this.postRepository.findById(request.id);
      if (!post) {
        return {
          success: false,
          error: 'Post not found'
        };
      }

      // 비즈니스 로직은 엔티티에서 처리
      post.update(request.title, request.content);

      await this.postRepository.update(post);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}
```

```typescript
// src/application/use-cases/DeletePostUseCase.ts
export interface DeletePostRequest {
  id: string;
}

export interface DeletePostResponse {
  success: boolean;
  error?: string;
}

export class DeletePostUseCase {
  constructor(private postRepository: IPostRepository) {}

  async execute(request: DeletePostRequest): Promise<DeletePostResponse> {
    try {
      const post = await this.postRepository.findById(request.id);
      if (!post) {
        return {
          success: false,
          error: 'Post not found'
        };
      }

      await this.postRepository.delete(request.id);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}
```

#### 3. Interface Adapters (어댑터 계층)

**Controllers**
```typescript
// src/adapters/controllers/PostController.ts
export class PostController {
  constructor(
    private createPostUseCase: CreatePostUseCase,
    private getAllPostsUseCase: GetAllPostsUseCase,
    private updatePostUseCase: UpdatePostUseCase,
    private deletePostUseCase: DeletePostUseCase,
    private presenter: IPostPresenter
  ) {}

  async createPost(title: string, content: string): Promise<void> {
    const response = await this.createPostUseCase.execute({ title, content });
    this.presenter.presentCreatePost(response);
  }

  async getAllPosts(): Promise<void> {
    const response = await this.getAllPostsUseCase.execute();
    this.presenter.presentAllPosts(response);
  }

  async updatePost(id: string, title: string, content: string): Promise<void> {
    const response = await this.updatePostUseCase.execute({ id, title, content });
    this.presenter.presentUpdatePost(response);
  }

  async deletePost(id: string): Promise<void> {
    const response = await this.deletePostUseCase.execute({ id });
    this.presenter.presentDeletePost(response);
  }
}
```

**Presenters**
```typescript
// src/adapters/presenters/IPostPresenter.ts
export interface IPostPresenter {
  presentCreatePost(response: CreatePostResponse): void;
  presentAllPosts(response: GetAllPostsResponse): void;
  presentUpdatePost(response: UpdatePostResponse): void;
  presentDeletePost(response: DeletePostResponse): void;
}

// src/adapters/presenters/CLIPostPresenter.ts
export class CLIPostPresenter implements IPostPresenter {
  presentCreatePost(response: CreatePostResponse): void {
    if (response.success) {
      console.log(`✓ Post created successfully (ID: ${response.postId})`);
    } else {
      console.error(`✗ Error: ${response.error}`);
    }
  }

  presentAllPosts(response: GetAllPostsResponse): void {
    if (response.posts.length === 0) {
      console.log('No posts found.');
      return;
    }

    console.log(`\n=== Posts (${response.posts.length}) ===`);
    response.posts.forEach(post => {
      console.log(`\n[${post.id}]`);
      console.log(`Title: ${post.title}`);
      console.log(`Content: ${post.content}`);
      console.log(`Created: ${post.createdAt.toLocaleString()}`);
      console.log(`Updated: ${post.updatedAt.toLocaleString()}`);
    });
  }

  presentUpdatePost(response: UpdatePostResponse): void {
    if (response.success) {
      console.log('✓ Post updated successfully');
    } else {
      console.error(`✗ Error: ${response.error}`);
    }
  }

  presentDeletePost(response: DeletePostResponse): void {
    if (response.success) {
      console.log('✓ Post deleted successfully');
    } else {
      console.error(`✗ Error: ${response.error}`);
    }
  }
}
```

**Gateways (Repository Implementations)**
```typescript
// src/adapters/gateways/JsonPostRepository.ts
export class JsonPostRepository implements IPostRepository {
  constructor(private filePath: string) {}

  async findAll(): Promise<Post[]> {
    const data = await this.readFile();
    return data.map(item => Post.reconstitute(
      item.id,
      item.title,
      item.content,
      new Date(item.createdAt),
      new Date(item.updatedAt)
    ));
  }

  async findById(id: string): Promise<Post | null> {
    const posts = await this.findAll();
    return posts.find(post => post.id === id) || null;
  }

  async findByTitle(title: string): Promise<Post | null> {
    const posts = await this.findAll();
    return posts.find(post => post.title === title) || null;
  }

  async save(post: Post): Promise<void> {
    const posts = await this.findAll();
    posts.push(post);
    await this.writeFile(posts);
  }

  async update(post: Post): Promise<void> {
    const posts = await this.findAll();
    const index = posts.findIndex(p => p.id === post.id);
    if (index !== -1) {
      posts[index] = post;
      await this.writeFile(posts);
    }
  }

  async delete(id: string): Promise<void> {
    const posts = await this.findAll();
    const filtered = posts.filter(post => post.id !== id);
    await this.writeFile(filtered);
  }

  private async readFile(): Promise<any[]> {
    try {
      const content = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(content);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  private async writeFile(posts: Post[]): Promise<void> {
    const data = posts.map(post => ({
      id: post.id,
      title: post.title,
      content: post.content,
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString()
    }));
    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));
  }
}
```

#### 4. Frameworks & Drivers (외부 계층)

```typescript
// src/infrastructure/cli/CLIApplication.ts
export class CLIApplication {
  constructor(
    private controller: PostController,
    private inputHandler: IInputHandler
  ) {}

  async start(): void {
    console.log('=== CLI Board - Clean Architecture ===\n');

    while (true) {
      this.displayMenu();
      const command = await this.inputHandler.prompt('Enter command: ');

      await this.handleCommand(command.trim().toLowerCase());
    }
  }

  private displayMenu(): void {
    console.log('\nCommands:');
    console.log('  add    - Create a new post');
    console.log('  list   - List all posts');
    console.log('  update - Update a post');
    console.log('  delete - Delete a post');
    console.log('  help   - Show this menu');
    console.log('  exit   - Exit application');
  }

  private async handleCommand(command: string): Promise<void> {
    switch (command) {
      case 'add':
        await this.handleAdd();
        break;
      case 'list':
        await this.controller.getAllPosts();
        break;
      case 'update':
        await this.handleUpdate();
        break;
      case 'delete':
        await this.handleDelete();
        break;
      case 'help':
        this.displayMenu();
        break;
      case 'exit':
        console.log('Goodbye!');
        process.exit(0);
      default:
        console.error('Unknown command. Type "help" for available commands.');
    }
  }

  private async handleAdd(): Promise<void> {
    const title = await this.inputHandler.prompt('Enter title: ');
    const content = await this.inputHandler.prompt('Enter content: ');
    await this.controller.createPost(title, content);
  }

  private async handleUpdate(): Promise<void> {
    const id = await this.inputHandler.prompt('Enter post ID: ');
    const title = await this.inputHandler.prompt('Enter new title: ');
    const content = await this.inputHandler.prompt('Enter new content: ');
    await this.controller.updatePost(id, title, content);
  }

  private async handleDelete(): Promise<void> {
    const id = await this.inputHandler.prompt('Enter post ID: ');
    await this.controller.deletePost(id);
  }
}
```

**Dependency Injection Container**
```typescript
// src/infrastructure/di/Container.ts
export class Container {
  static createApplication(): CLIApplication {
    // Repositories
    const postRepository = new JsonPostRepository('posts.json');

    // Use Cases
    const createPostUseCase = new CreatePostUseCase(postRepository);
    const getAllPostsUseCase = new GetAllPostsUseCase(postRepository);
    const updatePostUseCase = new UpdatePostUseCase(postRepository);
    const deletePostUseCase = new DeletePostUseCase(postRepository);

    // Presenter
    const presenter = new CLIPostPresenter();

    // Controller
    const controller = new PostController(
      createPostUseCase,
      getAllPostsUseCase,
      updatePostUseCase,
      deletePostUseCase,
      presenter
    );

    // Input Handler
    const inputHandler = new ReadlineInputHandler();

    // Application
    return new CLIApplication(controller, inputHandler);
  }
}
```

**Entry Point**
```typescript
// src/index.ts
import { Container } from './infrastructure/di/Container';

async function main() {
  const app = Container.createApplication();
  await app.start();
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
```

#### 5. 디렉토리 구조
```
cli-board/
├── src/
│   ├── domain/                          # 엔티티 계층 (가장 내부)
│   │   └── entities/
│   │       └── Post.ts
│   │
│   ├── application/                     # 응용 계층
│   │   ├── use-cases/
│   │   │   ├── CreatePostUseCase.ts
│   │   │   ├── GetAllPostsUseCase.ts
│   │   │   ├── UpdatePostUseCase.ts
│   │   │   └── DeletePostUseCase.ts
│   │   └── interfaces/
│   │       └── IPostRepository.ts
│   │
│   ├── adapters/                        # 어댑터 계층
│   │   ├── controllers/
│   │   │   └── PostController.ts
│   │   ├── presenters/
│   │   │   ├── IPostPresenter.ts
│   │   │   └── CLIPostPresenter.ts
│   │   └── gateways/
│   │       ├── JsonPostRepository.ts
│   │       └── InMemoryPostRepository.ts
│   │
│   ├── infrastructure/                  # 외부 계층
│   │   ├── cli/
│   │   │   ├── CLIApplication.ts
│   │   │   ├── IInputHandler.ts
│   │   │   └── ReadlineInputHandler.ts
│   │   └── di/
│   │       └── Container.ts
│   │
│   └── index.ts                         # 진입점
│
├── tests/
│   ├── domain/
│   │   └── entities/
│   │       └── Post.test.ts
│   ├── application/
│   │   └── use-cases/
│   │       ├── CreatePostUseCase.test.ts
│   │       ├── GetAllPostsUseCase.test.ts
│   │       ├── UpdatePostUseCase.test.ts
│   │       └── DeletePostUseCase.test.ts
│   ├── adapters/
│   │   ├── controllers/
│   │   ├── presenters/
│   │   └── gateways/
│   └── infrastructure/
│
├── dist/
├── tsconfig.json
├── package.json
└── README.md
```

### 의존성 방향 규칙

```
Infrastructure → Adapters → Application → Domain
     ↓              ↓            ↓            ↓
(CLI, File)   (Controller)  (Use Cases)  (Entities)

의존성은 항상 내부(Domain)를 향함
외부 계층은 내부 계층에 의존하지만, 내부 계층은 외부를 알지 못함
```

### 학습 포인트
- Clean Architecture의 핵심 개념
- 의존성 역전 원칙 (DIP) 실전 적용
- 계층 간 명확한 경계 설정
- Use Case 중심 설계
- 엔티티에 비즈니스 로직 집중
- Presenter를 통한 출력 분리
- DI Container를 통한 의존성 관리
- 테스트 가능성 극대화 (각 계층을 독립적으로 테스트)

### 체크리스트
- [ ] Domain 계층 구현 (Post 엔티티)
- [ ] Application 계층 구현 (모든 Use Cases)
- [ ] Interface Adapters 구현 (Controller, Presenter, Gateways)
- [ ] Infrastructure 구현 (CLI, DI Container)
- [ ] 의존성 방향 검증 (lint 규칙 설정)
- [ ] 각 계층별 단위 테스트 (90% 이상 커버리지)
- [ ] 통합 테스트
- [ ] E2E 테스트
- [ ] README에 Clean Architecture 설명 추가
- [ ] 아키텍처 다이어그램 작성

---

## Branch: `step-5-advanced-features`

### 목표
- Clean Architecture 기반 기능 확장
- 실전 프로젝트 수준의 기능 추가
- 다양한 디자인 패턴 적용

### 추가 기능

#### 1. 사용자 인증 시스템
```typescript
// src/domain/entities/User.ts
export class User {
  private constructor(
    private readonly _id: string,
    private _username: string,
    private _passwordHash: string,
    private readonly _createdAt: Date
  ) {}

  static create(username: string, password: string): User {
    const id = crypto.randomUUID();
    const passwordHash = hashPassword(password);
    return new User(id, username, passwordHash, new Date());
  }

  authenticate(password: string): boolean {
    return verifyPassword(password, this._passwordHash);
  }
}

// src/application/use-cases/LoginUseCase.ts
export class LoginUseCase {
  constructor(
    private userRepository: IUserRepository,
    private sessionManager: ISessionManager
  ) {}

  async execute(request: LoginRequest): Promise<LoginResponse> {
    const user = await this.userRepository.findByUsername(request.username);

    if (!user || !user.authenticate(request.password)) {
      return {
        success: false,
        error: 'Invalid credentials'
      };
    }

    const sessionToken = await this.sessionManager.createSession(user.id);

    return {
      success: true,
      sessionToken
    };
  }
}
```

#### 2. 카테고리 시스템
```typescript
// src/domain/entities/Category.ts
export class Category {
  constructor(
    private readonly _id: string,
    private _name: string,
    private _description: string
  ) {}

  static create(name: string, description: string): Category {
    const id = crypto.randomUUID();
    return new Category(id, name, description);
  }
}

// Post 엔티티에 카테고리 추가
export class Post {
  constructor(
    // ... 기존 필드
    private _categoryId: string | null = null
  ) {}

  assignCategory(categoryId: string): void {
    this._categoryId = categoryId;
  }
}

// Use Case
export class GetPostsByCategoryUseCase {
  constructor(private postRepository: IPostRepository) {}

  async execute(categoryId: string): Promise<GetPostsResponse> {
    const posts = await this.postRepository.findByCategoryId(categoryId);
    return { posts };
  }
}
```

#### 3. 검색 기능
```typescript
// src/application/use-cases/SearchPostsUseCase.ts
export interface SearchPostsRequest {
  query: string;
  categoryId?: string;
  sortBy?: 'date' | 'title';
  order?: 'asc' | 'desc';
}

export class SearchPostsUseCase {
  constructor(
    private postRepository: IPostRepository,
    private searchEngine: ISearchEngine
  ) {}

  async execute(request: SearchPostsRequest): Promise<SearchPostsResponse> {
    // 검색 엔진을 통한 전문 검색
    const results = await this.searchEngine.search(request.query);

    let posts = await this.postRepository.findByIds(results.map(r => r.id));

    // 카테고리 필터링
    if (request.categoryId) {
      posts = posts.filter(post => post.categoryId === request.categoryId);
    }

    // 정렬
    posts = this.sortPosts(posts, request.sortBy, request.order);

    return { posts };
  }
}
```

#### 4. 페이징 및 정렬
```typescript
// src/application/use-cases/GetPostsWithPaginationUseCase.ts
export interface PaginationRequest {
  page: number;
  pageSize: number;
  sortBy?: 'createdAt' | 'updatedAt' | 'title';
  order?: 'asc' | 'desc';
}

export interface PaginationResponse<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export class GetPostsWithPaginationUseCase {
  constructor(private postRepository: IPostRepository) {}

  async execute(request: PaginationRequest): Promise<PaginationResponse<Post>> {
    const allPosts = await this.postRepository.findAll();

    // 정렬
    const sortedPosts = this.sort(allPosts, request.sortBy, request.order);

    // 페이징
    const startIndex = (request.page - 1) * request.pageSize;
    const endIndex = startIndex + request.pageSize;
    const paginatedPosts = sortedPosts.slice(startIndex, endIndex);

    return {
      items: paginatedPosts,
      totalItems: allPosts.length,
      totalPages: Math.ceil(allPosts.length / request.pageSize),
      currentPage: request.page,
      pageSize: request.pageSize
    };
  }
}
```

#### 5. 태그 시스템
```typescript
// src/domain/entities/Tag.ts
export class Tag {
  constructor(
    private readonly _id: string,
    private _name: string
  ) {}
}

// src/domain/entities/Post.ts (태그 추가)
export class Post {
  private _tags: Set<string> = new Set();

  addTag(tagId: string): void {
    this._tags.add(tagId);
  }

  removeTag(tagId: string): void {
    this._tags.delete(tagId);
  }

  hasTag(tagId: string): boolean {
    return this._tags.has(tagId);
  }
}
```

#### 6. 이벤트 시스템 (Domain Events)
```typescript
// src/domain/events/DomainEvent.ts
export interface DomainEvent {
  occurredOn: Date;
  eventType: string;
}

export class PostCreatedEvent implements DomainEvent {
  occurredOn: Date = new Date();
  eventType = 'PostCreated';

  constructor(public readonly postId: string) {}
}

// src/domain/entities/Post.ts
export class Post {
  private domainEvents: DomainEvent[] = [];

  static create(title: string, content: string): Post {
    const post = new Post(/* ... */);
    post.addDomainEvent(new PostCreatedEvent(post.id));
    return post;
  }

  private addDomainEvent(event: DomainEvent): void {
    this.domainEvents.push(event);
  }

  getDomainEvents(): DomainEvent[] {
    return [...this.domainEvents];
  }

  clearDomainEvents(): void {
    this.domainEvents = [];
  }
}

// src/application/services/EventDispatcher.ts
export class EventDispatcher {
  private handlers: Map<string, EventHandler[]> = new Map();

  register(eventType: string, handler: EventHandler): void {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, []);
    }
    this.handlers.get(eventType)!.push(handler);
  }

  async dispatch(event: DomainEvent): Promise<void> {
    const handlers = this.handlers.get(event.eventType) || [];
    await Promise.all(handlers.map(handler => handler.handle(event)));
  }
}
```

#### 7. 커맨드/쿼리 분리 (CQRS 패턴)
```typescript
// Commands (쓰기 작업)
export interface Command {
  execute(): Promise<void>;
}

export class CreatePostCommand implements Command {
  constructor(
    private title: string,
    private content: string,
    private repository: IPostRepository
  ) {}

  async execute(): Promise<void> {
    const post = Post.create(this.title, this.content);
    await this.repository.save(post);
  }
}

// Queries (읽기 작업)
export interface Query<T> {
  execute(): Promise<T>;
}

export class GetAllPostsQuery implements Query<Post[]> {
  constructor(private repository: IPostRepository) {}

  async execute(): Promise<Post[]> {
    return await this.repository.findAll();
  }
}

// Command/Query Bus
export class CommandBus {
  async dispatch(command: Command): Promise<void> {
    await command.execute();
  }
}

export class QueryBus {
  async dispatch<T>(query: Query<T>): Promise<T> {
    return await query.execute();
  }
}
```

#### 8. 캐싱 레이어
```typescript
// src/adapters/gateways/CachedPostRepository.ts
export class CachedPostRepository implements IPostRepository {
  private cache: Map<string, Post> = new Map();

  constructor(
    private innerRepository: IPostRepository,
    private ttl: number = 60000 // 1분
  ) {}

  async findById(id: string): Promise<Post | null> {
    if (this.cache.has(id)) {
      return this.cache.get(id)!;
    }

    const post = await this.innerRepository.findById(id);
    if (post) {
      this.cache.set(id, post);
      setTimeout(() => this.cache.delete(id), this.ttl);
    }

    return post;
  }

  async save(post: Post): Promise<void> {
    await this.innerRepository.save(post);
    this.cache.set(post.id, post);
  }
}
```

#### 9. 로깅 시스템
```typescript
// src/infrastructure/logging/Logger.ts
export enum LogLevel {
  DEBUG,
  INFO,
  WARN,
  ERROR
}

export interface ILogger {
  debug(message: string, context?: any): void;
  info(message: string, context?: any): void;
  warn(message: string, context?: any): void;
  error(message: string, error?: Error): void;
}

export class ConsoleLogger implements ILogger {
  constructor(private minLevel: LogLevel = LogLevel.INFO) {}

  debug(message: string, context?: any): void {
    if (this.minLevel <= LogLevel.DEBUG) {
      console.debug(`[DEBUG] ${message}`, context);
    }
  }

  info(message: string, context?: any): void {
    if (this.minLevel <= LogLevel.INFO) {
      console.log(`[INFO] ${message}`, context);
    }
  }

  warn(message: string, context?: any): void {
    if (this.minLevel <= LogLevel.WARN) {
      console.warn(`[WARN] ${message}`, context);
    }
  }

  error(message: string, error?: Error): void {
    if (this.minLevel <= LogLevel.ERROR) {
      console.error(`[ERROR] ${message}`, error);
    }
  }
}
```

#### 10. 데이터 검증 및 DTO
```typescript
// src/application/dto/CreatePostDto.ts
export class CreatePostDto {
  constructor(
    public readonly title: string,
    public readonly content: string,
    public readonly categoryId?: string,
    public readonly tags?: string[]
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.title || this.title.trim().length === 0) {
      throw new ValidationError('Title is required');
    }
    if (this.title.length > 100) {
      throw new ValidationError('Title must be less than 100 characters');
    }
    if (!this.content || this.content.trim().length === 0) {
      throw new ValidationError('Content is required');
    }
  }
}
```

### 디렉토리 구조 (최종)
```
cli-board/
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   │   ├── Post.ts
│   │   │   ├── User.ts
│   │   │   ├── Category.ts
│   │   │   └── Tag.ts
│   │   ├── events/
│   │   │   ├── DomainEvent.ts
│   │   │   ├── PostCreatedEvent.ts
│   │   │   └── PostUpdatedEvent.ts
│   │   └── value-objects/
│   │       └── Email.ts
│   │
│   ├── application/
│   │   ├── use-cases/
│   │   │   ├── posts/
│   │   │   │   ├── CreatePostUseCase.ts
│   │   │   │   ├── GetAllPostsUseCase.ts
│   │   │   │   ├── SearchPostsUseCase.ts
│   │   │   │   └── GetPostsWithPaginationUseCase.ts
│   │   │   ├── users/
│   │   │   │   ├── RegisterUserUseCase.ts
│   │   │   │   └── LoginUseCase.ts
│   │   │   └── categories/
│   │   │       └── GetCategoriesUseCase.ts
│   │   ├── dto/
│   │   │   ├── CreatePostDto.ts
│   │   │   └── UpdatePostDto.ts
│   │   ├── interfaces/
│   │   │   ├── IPostRepository.ts
│   │   │   ├── IUserRepository.ts
│   │   │   ├── ISearchEngine.ts
│   │   │   └── ISessionManager.ts
│   │   └── services/
│   │       ├── EventDispatcher.ts
│   │       └── ValidationService.ts
│   │
│   ├── adapters/
│   │   ├── controllers/
│   │   │   ├── PostController.ts
│   │   │   ├── UserController.ts
│   │   │   └── CategoryController.ts
│   │   ├── presenters/
│   │   │   ├── IPostPresenter.ts
│   │   │   └── CLIPostPresenter.ts
│   │   └── gateways/
│   │       ├── JsonPostRepository.ts
│   │       ├── JsonUserRepository.ts
│   │       ├── CachedPostRepository.ts
│   │       ├── SimpleSearchEngine.ts
│   │       └── InMemorySessionManager.ts
│   │
│   ├── infrastructure/
│   │   ├── cli/
│   │   │   ├── CLIApplication.ts
│   │   │   ├── commands/
│   │   │   │   ├── BaseCommand.ts
│   │   │   │   ├── AddCommand.ts
│   │   │   │   ├── ListCommand.ts
│   │   │   │   ├── SearchCommand.ts
│   │   │   │   └── LoginCommand.ts
│   │   │   └── ReadlineInputHandler.ts
│   │   ├── di/
│   │   │   └── Container.ts
│   │   ├── logging/
│   │   │   ├── ILogger.ts
│   │   │   ├── ConsoleLogger.ts
│   │   │   └── FileLogger.ts
│   │   └── config/
│   │       └── Config.ts
│   │
│   └── index.ts
│
├── tests/
│   ├── domain/
│   ├── application/
│   ├── adapters/
│   ├── infrastructure/
│   └── e2e/
│
├── dist/
├── data/
│   ├── posts.json
│   ├── users.json
│   └── categories.json
├── logs/
├── tsconfig.json
├── jest.config.js
├── package.json
└── README.md
```

### 학습 포인트
- 사용자 인증 및 세션 관리
- 도메인 이벤트 패턴
- CQRS 패턴 기초
- 캐싱 전략 (Decorator 패턴)
- 검색 엔진 통합
- DTO와 엔티티 분리
- 로깅 시스템 구축
- Command 패턴
- 실전 프로젝트 구조

### 체크리스트
- [ ] 사용자 인증 시스템 구현
- [ ] 카테고리 및 태그 시스템 추가
- [ ] 검색 기능 구현
- [ ] 페이징 및 정렬 기능
- [ ] 도메인 이벤트 시스템 구축
- [ ] 로깅 시스템 통합
- [ ] 캐싱 레이어 추가
- [ ] Command 패턴 적용
- [ ] E2E 테스트 작성
- [ ] 성능 테스트
- [ ] 완전한 문서화 (API 문서, 아키텍처 다이어그램)

---

## 학습 목표 요약

### 각 단계별 핵심 개념

| 브랜치 | 핵심 개념 | 학습 시간 |
|--------|----------|----------|
| main | 함수형 프로그래밍, Node.js 기초 | 1-2일 |
| step-1-class-refactor | 클래스, 책임 분리, 테스트 | 2-3일 |
| step-2-oop-principles | OOP, SOLID, TypeScript | 3-5일 |
| step-3-mvc-pattern | MVC 패턴, 계층 분리 | 2-3일 |
| step-4-clean-architecture | Clean Architecture, DI, Use Cases | 5-7일 |
| step-5-advanced-features | 실전 패턴, 고급 기능 | 7-10일 |

### 전체 학습 로드맵 (예상 시간: 3-4주)

```
Week 1: main → step-1-class-refactor → step-2-oop-principles
Week 2: step-3-mvc-pattern
Week 3-4: step-4-clean-architecture → step-5-advanced-features
```

---

## 시작 가이드

### 1. 현재 상태 확인
```bash
git branch
# * main
```

### 2. 다음 단계로 이동
```bash
git checkout -b step-1-class-refactor
```

### 3. 각 브랜치의 README 확인
각 브랜치에는 해당 단계의 상세한 설명과 학습 자료가 포함된 README가 있습니다.

### 4. 코드 비교
```bash
# 이전 단계와 비교
git diff step-1-class-refactor step-2-oop-principles

# 특정 파일 비교
git diff step-1-class-refactor step-2-oop-principles -- src/index.ts
```

---

## 참고 자료

### 책
- "Clean Architecture" by Robert C. Martin
- "Domain-Driven Design" by Eric Evans
- "Patterns of Enterprise Application Architecture" by Martin Fowler

### 온라인 자료
- [Clean Architecture 소개 (Uncle Bob)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID 원칙 설명](https://www.digitalocean.com/community/conceptual_articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design)
- [TypeScript 공식 문서](https://www.typescriptlang.org/docs/)

---

## 기여 및 피드백

이 로드맵은 학습 목적으로 작성되었습니다. 개선 사항이나 피드백이 있다면 Issue를 통해 공유해주세요.
