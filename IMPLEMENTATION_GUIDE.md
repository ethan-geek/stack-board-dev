# CLI Board 구현 가이드

이 문서는 각 브랜치에서 수행해야 할 구체적인 작업 내용을 단계별로 설명합니다.

---

## Step 1: Class Refactor (step-1-class-refactor)

### 목표
함수형 코드를 클래스 기반 구조로 리팩토링하고, 관심사를 분리합니다.

### 작업 순서

#### 1. 프로젝트 구조 재구성

```bash
# 브랜치 생성
git checkout -b step-1-class-refactor

# 새로운 디렉토리 생성
mkdir -p src tests
```

#### 2. PostRepository 클래스 작성

**src/PostRepository.js**
```javascript
const fs = require('fs');
const path = require('path');

/**
 * 게시글 데이터 접근을 담당하는 클래스
 * 책임: 파일 시스템과의 상호작용
 */
class PostRepository {
  constructor(filePath = 'posts.json') {
    this.filePath = path.resolve(filePath);
  }

  /**
   * 모든 게시글을 조회합니다.
   * @returns {Array<Object>} 게시글 배열
   */
  findAll() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  /**
   * 제목으로 게시글을 조회합니다.
   * @param {string} title 검색할 제목
   * @returns {Object|undefined} 찾은 게시글 또는 undefined
   */
  findByTitle(title) {
    const posts = this.findAll();
    return posts.find(post => post.title === title);
  }

  /**
   * 게시글을 저장합니다.
   * @param {Object} post 저장할 게시글
   */
  save(post) {
    const posts = this.findAll();
    posts.push(post);
    this._writeToFile(posts);
  }

  /**
   * 게시글을 업데이트합니다.
   * @param {string} oldTitle 기존 제목
   * @param {Object} newPost 새로운 게시글 데이터
   * @returns {boolean} 업데이트 성공 여부
   */
  update(oldTitle, newPost) {
    const posts = this.findAll();
    const index = posts.findIndex(post => post.title === oldTitle);

    if (index === -1) {
      return false;
    }

    posts[index] = newPost;
    this._writeToFile(posts);
    return true;
  }

  /**
   * 게시글을 삭제합니다.
   * @param {string} title 삭제할 게시글의 제목
   * @returns {boolean} 삭제 성공 여부
   */
  delete(title) {
    const posts = this.findAll();
    const filteredPosts = posts.filter(post => post.title !== title);

    if (posts.length === filteredPosts.length) {
      return false;
    }

    this._writeToFile(filteredPosts);
    return true;
  }

  /**
   * 파일에 데이터를 씁니다.
   * @private
   * @param {Array<Object>} posts 저장할 게시글 배열
   */
  _writeToFile(posts) {
    fs.writeFileSync(this.filePath, JSON.stringify(posts, null, 2));
  }
}

module.exports = PostRepository;
```

#### 3. PostService 클래스 작성

**src/PostService.js**
```javascript
/**
 * 게시글 관련 비즈니스 로직을 담당하는 클래스
 * 책임: 게시글 CRUD 로직, 유효성 검증
 */
class PostService {
  constructor(repository) {
    this.repository = repository;
  }

  /**
   * 새 게시글을 생성합니다.
   * @param {string} title 제목
   * @param {string} content 내용
   * @returns {Object} { success: boolean, message: string }
   */
  createPost(title, content) {
    // 유효성 검증
    if (!title || title.trim() === '') {
      return {
        success: false,
        message: '제목을 입력해주세요.'
      };
    }

    if (!content || content.trim() === '') {
      return {
        success: false,
        message: '내용을 입력해주세요.'
      };
    }

    // 중복 체크
    const existingPost = this.repository.findByTitle(title);
    if (existingPost) {
      return {
        success: false,
        message: '동일한 제목의 게시글이 이미 존재합니다.'
      };
    }

    // 저장
    const post = { title, content };
    this.repository.save(post);

    return {
      success: true,
      message: '새 게시글이 성공적으로 추가되었습니다!'
    };
  }

  /**
   * 모든 게시글을 조회합니다.
   * @returns {Array<Object>} 게시글 배열
   */
  getAllPosts() {
    return this.repository.findAll();
  }

  /**
   * 게시글을 수정합니다.
   * @param {string} oldTitle 기존 제목
   * @param {string} newTitle 새 제목
   * @param {string} newContent 새 내용
   * @returns {Object} { success: boolean, message: string }
   */
  updatePost(oldTitle, newTitle, newContent) {
    // 유효성 검증
    if (!newTitle || newTitle.trim() === '') {
      return {
        success: false,
        message: '새 제목을 입력해주세요.'
      };
    }

    if (!newContent || newContent.trim() === '') {
      return {
        success: false,
        message: '새 내용을 입력해주세요.'
      };
    }

    // 기존 게시글 확인
    const oldPost = this.repository.findByTitle(oldTitle);
    if (!oldPost) {
      return {
        success: false,
        message: '해당 제목의 게시글을 찾을 수 없습니다.'
      };
    }

    // 제목이 변경되는 경우 중복 체크
    if (oldTitle !== newTitle) {
      const existingPost = this.repository.findByTitle(newTitle);
      if (existingPost) {
        return {
          success: false,
          message: '동일한 제목의 게시글이 이미 존재합니다.'
        };
      }
    }

    // 업데이트
    const success = this.repository.update(oldTitle, {
      title: newTitle,
      content: newContent
    });

    return {
      success,
      message: success
        ? '게시글이 성공적으로 수정되었습니다.'
        : '게시글 수정에 실패했습니다.'
    };
  }

  /**
   * 게시글을 삭제합니다.
   * @param {string} title 삭제할 게시글의 제목
   * @returns {Object} { success: boolean, message: string }
   */
  deletePost(title) {
    const success = this.repository.delete(title);

    return {
      success,
      message: success
        ? '게시글이 성공적으로 삭제되었습니다.'
        : '해당 제목의 게시글을 찾을 수 없습니다.'
    };
  }
}

module.exports = PostService;
```

#### 4. CLIInterface 클래스 작성

**src/CLIInterface.js**
```javascript
const readline = require('readline');

/**
 * CLI 사용자 인터페이스를 담당하는 클래스
 * 책임: 사용자 입력 처리, 출력 표시
 */
class CLIInterface {
  constructor(postService) {
    this.postService = postService;
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  /**
   * 애플리케이션을 시작합니다.
   */
  async start() {
    console.log('Welcome to CLI Board!');

    while (true) {
      this._showHelp();
      const command = await this._prompt('명령어를 입력하세요: ');

      const shouldExit = await this._handleCommand(command.trim());
      if (shouldExit) {
        break;
      }
    }

    this.rl.close();
  }

  /**
   * 명령어를 처리합니다.
   * @private
   * @param {string} command 사용자 입력 명령어
   * @returns {Promise<boolean>} 종료 여부
   */
  async _handleCommand(command) {
    switch (command) {
      case 'add':
        await this._handleAdd();
        break;
      case 'list':
        this._handleList();
        break;
      case 'update':
        await this._handleUpdate();
        break;
      case 'delete':
        await this._handleDelete();
        break;
      case 'help':
        this._showHelp();
        break;
      case 'exit':
        console.log('프로그램을 종료합니다.');
        return true;
      default:
        console.log('알 수 없는 명령어입니다.');
        break;
    }
    return false;
  }

  /**
   * 게시글 추가를 처리합니다.
   * @private
   */
  async _handleAdd() {
    const title = await this._prompt('제목을 입력하세요: ');
    const content = await this._prompt('내용을 입력하세요: ');

    const result = this.postService.createPost(title, content);
    console.log(result.message);
  }

  /**
   * 게시글 목록을 표시합니다.
   * @private
   */
  _handleList() {
    const posts = this.postService.getAllPosts();

    if (posts.length === 0) {
      console.log('작성된 게시글이 없습니다.');
      return;
    }

    posts.forEach((post, index) => {
      console.log(`${index + 1}. 제목: ${post.title}`);
      console.log(`   내용: ${post.content}`);
    });
  }

  /**
   * 게시글 수정을 처리합니다.
   * @private
   */
  async _handleUpdate() {
    const oldTitle = await this._prompt('수정할 게시글의 제목을 입력하세요: ');
    const newTitle = await this._prompt('새 제목을 입력하세요: ');
    const newContent = await this._prompt('새 내용을 입력하세요: ');

    const result = this.postService.updatePost(oldTitle, newTitle, newContent);
    console.log(result.message);
  }

  /**
   * 게시글 삭제를 처리합니다.
   * @private
   */
  async _handleDelete() {
    const title = await this._prompt('삭제할 게시글의 제목을 입력하세요: ');

    const result = this.postService.deletePost(title);
    console.log(result.message);
  }

  /**
   * 도움말을 표시합니다.
   * @private
   */
  _showHelp() {
    console.log(`
Commands:
  add    - Add a new post
  list   - List all posts
  update - Update a post
  delete - Delete a post
  help   - Show help message
  exit   - Exit the program
    `);
  }

  /**
   * 사용자에게 질문하고 입력을 받습니다.
   * @private
   * @param {string} query 질문 내용
   * @returns {Promise<string>} 사용자 입력
   */
  _prompt(query) {
    return new Promise((resolve) => {
      this.rl.question(query, resolve);
    });
  }
}

module.exports = CLIInterface;
```

#### 5. 메인 파일 작성

**src/index.js**
```javascript
const PostRepository = require('./PostRepository');
const PostService = require('./PostService');
const CLIInterface = require('./CLIInterface');

// 의존성 주입
const repository = new PostRepository('posts.json');
const service = new PostService(repository);
const cli = new CLIInterface(service);

// 애플리케이션 시작
cli.start();
```

#### 6. Jest 설정

```bash
npm install --save-dev jest
```

**package.json 수정**
```json
{
  "name": "cli-board",
  "version": "1.0.0",
  "description": "A simple CLI board program with class-based architecture",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "devDependencies": {
    "jest": "^29.7.0"
  }
}
```

**jest.config.js**
```javascript
module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/index.js'
  ],
  testMatch: [
    '**/tests/**/*.test.js'
  ]
};
```

#### 7. 테스트 작성

**tests/PostRepository.test.js**
```javascript
const fs = require('fs');
const PostRepository = require('../src/PostRepository');

// fs 모듈 모킹
jest.mock('fs');

describe('PostRepository', () => {
  let repository;
  const testFilePath = 'test-posts.json';

  beforeEach(() => {
    repository = new PostRepository(testFilePath);
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    test('파일이 없을 때 빈 배열을 반환해야 함', () => {
      fs.readFileSync.mockImplementation(() => {
        const error = new Error('File not found');
        error.code = 'ENOENT';
        throw error;
      });

      const result = repository.findAll();
      expect(result).toEqual([]);
    });

    test('파일이 있을 때 게시글 배열을 반환해야 함', () => {
      const mockPosts = [
        { title: 'Test 1', content: 'Content 1' },
        { title: 'Test 2', content: 'Content 2' }
      ];
      fs.readFileSync.mockReturnValue(JSON.stringify(mockPosts));

      const result = repository.findAll();
      expect(result).toEqual(mockPosts);
    });
  });

  describe('findByTitle', () => {
    test('제목이 일치하는 게시글을 찾아야 함', () => {
      const mockPosts = [
        { title: 'Test 1', content: 'Content 1' },
        { title: 'Test 2', content: 'Content 2' }
      ];
      fs.readFileSync.mockReturnValue(JSON.stringify(mockPosts));

      const result = repository.findByTitle('Test 1');
      expect(result).toEqual(mockPosts[0]);
    });

    test('일치하는 게시글이 없으면 undefined를 반환해야 함', () => {
      fs.readFileSync.mockReturnValue(JSON.stringify([]));

      const result = repository.findByTitle('Nonexistent');
      expect(result).toBeUndefined();
    });
  });

  describe('save', () => {
    test('새 게시글을 저장해야 함', () => {
      const existingPosts = [{ title: 'Old', content: 'Old content' }];
      fs.readFileSync.mockReturnValue(JSON.stringify(existingPosts));

      const newPost = { title: 'New', content: 'New content' };
      repository.save(newPost);

      expect(fs.writeFileSync).toHaveBeenCalledWith(
        expect.any(String),
        JSON.stringify([...existingPosts, newPost], null, 2)
      );
    });
  });

  describe('update', () => {
    test('기존 게시글을 업데이트해야 함', () => {
      const mockPosts = [
        { title: 'Test 1', content: 'Content 1' },
        { title: 'Test 2', content: 'Content 2' }
      ];
      fs.readFileSync.mockReturnValue(JSON.stringify(mockPosts));

      const updatedPost = { title: 'Updated', content: 'Updated content' };
      const result = repository.update('Test 1', updatedPost);

      expect(result).toBe(true);
      expect(fs.writeFileSync).toHaveBeenCalled();
    });

    test('존재하지 않는 게시글은 false를 반환해야 함', () => {
      fs.readFileSync.mockReturnValue(JSON.stringify([]));

      const result = repository.update('Nonexistent', {});
      expect(result).toBe(false);
    });
  });

  describe('delete', () => {
    test('게시글을 삭제해야 함', () => {
      const mockPosts = [
        { title: 'Test 1', content: 'Content 1' },
        { title: 'Test 2', content: 'Content 2' }
      ];
      fs.readFileSync.mockReturnValue(JSON.stringify(mockPosts));

      const result = repository.delete('Test 1');

      expect(result).toBe(true);
      expect(fs.writeFileSync).toHaveBeenCalledWith(
        expect.any(String),
        JSON.stringify([mockPosts[1]], null, 2)
      );
    });

    test('존재하지 않는 게시글은 false를 반환해야 함', () => {
      fs.readFileSync.mockReturnValue(JSON.stringify([]));

      const result = repository.delete('Nonexistent');
      expect(result).toBe(false);
    });
  });
});
```

**tests/PostService.test.js**
```javascript
const PostService = require('../src/PostService');

describe('PostService', () => {
  let service;
  let mockRepository;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findByTitle: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    service = new PostService(mockRepository);
  });

  describe('createPost', () => {
    test('유효한 게시글을 생성해야 함', () => {
      mockRepository.findByTitle.mockReturnValue(undefined);

      const result = service.createPost('Test Title', 'Test Content');

      expect(result.success).toBe(true);
      expect(mockRepository.save).toHaveBeenCalledWith({
        title: 'Test Title',
        content: 'Test Content'
      });
    });

    test('빈 제목은 에러를 반환해야 함', () => {
      const result = service.createPost('', 'Content');

      expect(result.success).toBe(false);
      expect(result.message).toContain('제목');
    });

    test('빈 내용은 에러를 반환해야 함', () => {
      const result = service.createPost('Title', '');

      expect(result.success).toBe(false);
      expect(result.message).toContain('내용');
    });

    test('중복 제목은 에러를 반환해야 함', () => {
      mockRepository.findByTitle.mockReturnValue({
        title: 'Existing',
        content: 'Content'
      });

      const result = service.createPost('Existing', 'New Content');

      expect(result.success).toBe(false);
      expect(result.message).toContain('이미 존재');
    });
  });

  describe('getAllPosts', () => {
    test('모든 게시글을 반환해야 함', () => {
      const mockPosts = [
        { title: 'Test 1', content: 'Content 1' },
        { title: 'Test 2', content: 'Content 2' }
      ];
      mockRepository.findAll.mockReturnValue(mockPosts);

      const result = service.getAllPosts();

      expect(result).toEqual(mockPosts);
    });
  });

  describe('updatePost', () => {
    test('게시글을 업데이트해야 함', () => {
      mockRepository.findByTitle.mockImplementation((title) => {
        if (title === 'Old Title') {
          return { title: 'Old Title', content: 'Old Content' };
        }
        return undefined;
      });
      mockRepository.update.mockReturnValue(true);

      const result = service.updatePost('Old Title', 'New Title', 'New Content');

      expect(result.success).toBe(true);
      expect(mockRepository.update).toHaveBeenCalled();
    });

    test('존재하지 않는 게시글은 에러를 반환해야 함', () => {
      mockRepository.findByTitle.mockReturnValue(undefined);

      const result = service.updatePost('Nonexistent', 'New', 'New');

      expect(result.success).toBe(false);
      expect(result.message).toContain('찾을 수 없습니다');
    });
  });

  describe('deletePost', () => {
    test('게시글을 삭제해야 함', () => {
      mockRepository.delete.mockReturnValue(true);

      const result = service.deletePost('Test');

      expect(result.success).toBe(true);
      expect(mockRepository.delete).toHaveBeenCalledWith('Test');
    });

    test('존재하지 않는 게시글은 실패를 반환해야 함', () => {
      mockRepository.delete.mockReturnValue(false);

      const result = service.deletePost('Nonexistent');

      expect(result.success).toBe(false);
    });
  });
});
```

#### 8. README 업데이트

**README.md**에 다음 내용 추가:
- 클래스 기반 구조 설명
- 각 클래스의 책임
- 의존성 주입 패턴 설명
- 테스트 실행 방법

#### 9. 커밋

```bash
git add .
git commit -m "refactor: 함수형 코드를 클래스 기반 구조로 리팩토링

- PostRepository: 데이터 접근 계층
- PostService: 비즈니스 로직 계층
- CLIInterface: UI 계층
- Jest 테스트 프레임워크 도입
- 의존성 주입 패턴 적용"
```

---

## Step 2: OOP Principles + TypeScript (step-2-oop-principles)

### 목표
OOP 원칙과 SOLID 원칙을 적용하고, TypeScript로 전환합니다.

### 작업 순서

#### 1. TypeScript 설정

```bash
git checkout -b step-2-oop-principles

# TypeScript 및 필요한 패키지 설치
npm install --save-dev typescript @types/node ts-node ts-jest @types/jest

# TypeScript 설정 파일 생성
npx tsc --init
```

**tsconfig.json**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

**jest.config.js 수정**
```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/index.ts'
  ]
};
```

**package.json 수정**
```json
{
  "scripts": {
    "build": "tsc",
    "start": "npm run build && node dist/index.js",
    "dev": "ts-node src/index.ts",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "clean": "rm -rf dist"
  }
}
```

#### 2. 도메인 모델 작성 (캡슐화)

**src/models/Post.ts**
```typescript
/**
 * Post 엔티티
 * 캡슐화: private 필드와 getter/setter를 통한 데이터 보호
 */
export class Post {
  private readonly _title: string;
  private readonly _content: string;
  private readonly _createdAt: Date;

  constructor(title: string, content: string) {
    // 생성 시 검증
    this.validateTitle(title);
    this.validateContent(content);

    this._title = title;
    this._content = content;
    this._createdAt = new Date();
  }

  // Getter (읽기 전용 속성)
  get title(): string {
    return this._title;
  }

  get content(): string {
    return this._content;
  }

  get createdAt(): Date {
    return new Date(this._createdAt); // 불변성 유지를 위한 복사본 반환
  }

  // 검증 로직 (캡슐화된 비즈니스 규칙)
  private validateTitle(title: string): void {
    if (!title || title.trim().length === 0) {
      throw new Error('제목은 비어있을 수 없습니다.');
    }
    if (title.length > 100) {
      throw new Error('제목은 100자를 초과할 수 없습니다.');
    }
  }

  private validateContent(content: string): void {
    if (!content || content.trim().length === 0) {
      throw new Error('내용은 비어있을 수 없습니다.');
    }
  }

  // 비즈니스 로직
  matches(keyword: string): boolean {
    const lowerKeyword = keyword.toLowerCase();
    return (
      this._title.toLowerCase().includes(lowerKeyword) ||
      this._content.toLowerCase().includes(lowerKeyword)
    );
  }

  // 객체 직렬화 (영속성을 위한 변환)
  toJSON(): { title: string; content: string; createdAt: string } {
    return {
      title: this._title,
      content: this._content,
      createdAt: this._createdAt.toISOString()
    };
  }

  // 역직렬화 (정적 팩토리 메서드)
  static fromJSON(data: {
    title: string;
    content: string;
    createdAt: string;
  }): Post {
    const post = new Post(data.title, data.content);
    // createdAt는 생성자에서 설정되므로 별도 처리 필요시 여기서 수행
    return post;
  }
}
```

#### 3. 인터페이스 정의 (추상화)

**src/interfaces/IPostRepository.ts**
```typescript
import { Post } from '../models/Post';

/**
 * Post Repository 인터페이스
 * 추상화: 구현 세부사항을 숨기고 계약만 정의
 */
export interface IPostRepository {
  findAll(): Post[];
  findByTitle(title: string): Post | undefined;
  save(post: Post): void;
  update(oldTitle: string, newPost: Post): boolean;
  delete(title: string): boolean;
}
```

**src/interfaces/IStorageAdapter.ts**
```typescript
/**
 * Storage Adapter 인터페이스
 * 다형성: 다양한 저장소 구현을 허용
 */
export interface IStorageAdapter<T> {
  read(): T[];
  write(data: T[]): void;
}
```

#### 4. 추상 클래스 구현 (추상화 + 상속)

**src/repositories/BaseRepository.ts**
```typescript
import { IStorageAdapter } from '../interfaces/IStorageAdapter';

/**
 * Base Repository 추상 클래스
 * 상속: 공통 기능을 하위 클래스에 제공
 * 추상화: 구체적인 타입은 하위 클래스에서 결정
 */
export abstract class BaseRepository<T> {
  constructor(protected storageAdapter: IStorageAdapter<T>) {}

  // 공통 메서드 (Template Method 패턴)
  protected readAll(): T[] {
    try {
      return this.storageAdapter.read();
    } catch (error) {
      console.error('Failed to read data:', error);
      return [];
    }
  }

  protected writeAll(items: T[]): void {
    try {
      this.storageAdapter.write(items);
    } catch (error) {
      console.error('Failed to write data:', error);
      throw error;
    }
  }

  // 추상 메서드 (하위 클래스에서 구현 필수)
  abstract findAll(): T[];
  abstract save(item: T): void;
}
```

#### 5. Storage Adapter 구현 (다형성)

**src/adapters/JsonStorageAdapter.ts**
```typescript
import * as fs from 'fs';
import * as path from 'path';
import { IStorageAdapter } from '../interfaces/IStorageAdapter';

/**
 * JSON 파일 기반 Storage Adapter
 * 다형성: IStorageAdapter 인터페이스 구현
 */
export class JsonStorageAdapter<T> implements IStorageAdapter<T> {
  private readonly filePath: string;

  constructor(fileName: string) {
    this.filePath = path.resolve(fileName);
  }

  read(): T[] {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  write(data: T[]): void {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }
}
```

**src/adapters/InMemoryStorageAdapter.ts**
```typescript
import { IStorageAdapter } from '../interfaces/IStorageAdapter';

/**
 * 메모리 기반 Storage Adapter (테스트용)
 * 다형성: 동일한 인터페이스, 다른 구현
 */
export class InMemoryStorageAdapter<T> implements IStorageAdapter<T> {
  private data: T[] = [];

  read(): T[] {
    return [...this.data]; // 복사본 반환 (불변성)
  }

  write(data: T[]): void {
    this.data = [...data]; // 복사본 저장
  }

  // 테스트용 메서드
  clear(): void {
    this.data = [];
  }
}
```

#### 6. PostRepository 구현 (상속 + SOLID)

**src/repositories/PostRepository.ts**
```typescript
import { Post } from '../models/Post';
import { IPostRepository } from '../interfaces/IPostRepository';
import { BaseRepository } from './BaseRepository';
import { IStorageAdapter } from '../interfaces/IStorageAdapter';

/**
 * Post Repository 구현
 * 상속: BaseRepository 확장
 * S (SRP): 게시글 데이터 관리만 담당
 * O (OCP): 확장에 열려있고 수정에 닫혀있음
 * L (LSP): IPostRepository 계약 준수
 * I (ISP): 필요한 메서드만 포함
 * D (DIP): 구체적인 Storage가 아닌 IStorageAdapter에 의존
 */
export class PostRepository
  extends BaseRepository<ReturnType<Post['toJSON']>>
  implements IPostRepository
{
  constructor(storageAdapter: IStorageAdapter<ReturnType<Post['toJSON']>>) {
    super(storageAdapter);
  }

  findAll(): Post[] {
    const data = this.readAll();
    return data.map(item => Post.fromJSON(item));
  }

  findByTitle(title: string): Post | undefined {
    const posts = this.findAll();
    return posts.find(post => post.title === title);
  }

  save(post: Post): void {
    const posts = this.findAll();
    const data = [...posts.map(p => p.toJSON()), post.toJSON()];
    this.writeAll(data);
  }

  update(oldTitle: string, newPost: Post): boolean {
    const posts = this.findAll();
    const index = posts.findIndex(p => p.title === oldTitle);

    if (index === -1) {
      return false;
    }

    const updatedData = posts.map((p, i) =>
      i === index ? newPost.toJSON() : p.toJSON()
    );
    this.writeAll(updatedData);
    return true;
  }

  delete(title: string): boolean {
    const posts = this.findAll();
    const filteredPosts = posts.filter(p => p.title !== title);

    if (posts.length === filteredPosts.length) {
      return false;
    }

    this.writeAll(filteredPosts.map(p => p.toJSON()));
    return true;
  }
}
```

#### 7. 검증 서비스 (SRP)

**src/services/PostValidator.ts**
```typescript
import { Post } from '../models/Post';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Post 검증 서비스
 * S (SRP): 검증 로직만 담당
 */
export class PostValidator {
  validate(title: string, content: string): ValidationResult {
    const errors: string[] = [];

    if (!title || title.trim().length === 0) {
      errors.push('제목은 비어있을 수 없습니다.');
    } else if (title.length > 100) {
      errors.push('제목은 100자를 초과할 수 없습니다.');
    }

    if (!content || content.trim().length === 0) {
      errors.push('내용은 비어있을 수 없습니다.');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  validateUpdate(
    oldTitle: string,
    newTitle: string,
    newContent: string
  ): ValidationResult {
    const errors: string[] = [];

    if (!oldTitle || oldTitle.trim().length === 0) {
      errors.push('기존 제목을 입력해주세요.');
    }

    const newPostValidation = this.validate(newTitle, newContent);
    errors.push(...newPostValidation.errors);

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}
```

#### 8. PostService 리팩토링 (DIP)

**src/services/PostService.ts**
```typescript
import { Post } from '../models/Post';
import { IPostRepository } from '../interfaces/IPostRepository';
import { PostValidator, ValidationResult } from './PostValidator';

export interface ServiceResult {
  success: boolean;
  message: string;
  data?: any;
}

/**
 * Post 서비스
 * D (DIP): 구체적인 Repository가 아닌 인터페이스에 의존
 */
export class PostService {
  constructor(
    private repository: IPostRepository,
    private validator: PostValidator
  ) {}

  createPost(title: string, content: string): ServiceResult {
    // 검증
    const validation = this.validator.validate(title, content);
    if (!validation.isValid) {
      return {
        success: false,
        message: validation.errors.join(', ')
      };
    }

    // 중복 체크
    const existingPost = this.repository.findByTitle(title);
    if (existingPost) {
      return {
        success: false,
        message: '동일한 제목의 게시글이 이미 존재합니다.'
      };
    }

    // 생성 및 저장
    try {
      const post = new Post(title, content);
      this.repository.save(post);

      return {
        success: true,
        message: '새 게시글이 성공적으로 추가되었습니다!'
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  getAllPosts(): Post[] {
    return this.repository.findAll();
  }

  updatePost(
    oldTitle: string,
    newTitle: string,
    newContent: string
  ): ServiceResult {
    // 검증
    const validation = this.validator.validateUpdate(
      oldTitle,
      newTitle,
      newContent
    );
    if (!validation.isValid) {
      return {
        success: false,
        message: validation.errors.join(', ')
      };
    }

    // 기존 게시글 확인
    const oldPost = this.repository.findByTitle(oldTitle);
    if (!oldPost) {
      return {
        success: false,
        message: '해당 제목의 게시글을 찾을 수 없습니다.'
      };
    }

    // 제목 변경 시 중복 체크
    if (oldTitle !== newTitle) {
      const existingPost = this.repository.findByTitle(newTitle);
      if (existingPost) {
        return {
          success: false,
          message: '동일한 제목의 게시글이 이미 존재합니다.'
        };
      }
    }

    // 업데이트
    try {
      const newPost = new Post(newTitle, newContent);
      const success = this.repository.update(oldTitle, newPost);

      return {
        success,
        message: success
          ? '게시글이 성공적으로 수정되었습니다.'
          : '게시글 수정에 실패했습니다.'
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message
      };
    }
  }

  deletePost(title: string): ServiceResult {
    const success = this.repository.delete(title);

    return {
      success,
      message: success
        ? '게시글이 성공적으로 삭제되었습니다.'
        : '해당 제목의 게시글을 찾을 수 없습니다.'
    };
  }

  searchPosts(keyword: string): Post[] {
    const allPosts = this.repository.findAll();
    return allPosts.filter(post => post.matches(keyword));
  }
}
```

#### 9. Formatter 패턴 (OCP)

**src/formatters/PostFormatter.ts**
```typescript
import { Post } from '../models/Post';

/**
 * Post Formatter 추상 클래스
 * O (OCP): 새로운 포맷터 추가 시 기존 코드 수정 불필요
 */
export abstract class PostFormatter {
  abstract format(post: Post, index?: number): string;

  formatMultiple(posts: Post[]): string {
    return posts
      .map((post, index) => this.format(post, index + 1))
      .join('\n\n');
  }
}

/**
 * 간단한 포맷터
 */
export class SimplePostFormatter extends PostFormatter {
  format(post: Post, index?: number): string {
    const prefix = index !== undefined ? `${index}. ` : '';
    return `${prefix}${post.title}: ${post.content}`;
  }
}

/**
 * 상세 포맷터
 */
export class DetailedPostFormatter extends PostFormatter {
  format(post: Post, index?: number): string {
    const prefix = index !== undefined ? `${index}. ` : '';
    return `${prefix}제목: ${post.title}\n   내용: ${post.content}\n   작성일: ${post.createdAt.toLocaleString()}`;
  }
}
```

#### 10. CLI Interface 업데이트

**src/cli/CLIInterface.ts**
```typescript
import * as readline from 'readline';
import { PostService } from '../services/PostService';
import { PostFormatter } from '../formatters/PostFormatter';

/**
 * CLI 인터페이스
 * D (DIP): PostService 인터페이스에 의존
 */
export class CLIInterface {
  private rl: readline.Interface;

  constructor(
    private postService: PostService,
    private formatter: PostFormatter
  ) {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  async start(): Promise<void> {
    console.log('Welcome to CLI Board - OOP Edition!');

    while (true) {
      this.showHelp();
      const command = await this.prompt('명령어를 입력하세요: ');

      const shouldExit = await this.handleCommand(command.trim());
      if (shouldExit) {
        break;
      }
    }

    this.rl.close();
  }

  private async handleCommand(command: string): Promise<boolean> {
    switch (command.toLowerCase()) {
      case 'add':
        await this.handleAdd();
        break;
      case 'list':
        this.handleList();
        break;
      case 'update':
        await this.handleUpdate();
        break;
      case 'delete':
        await this.handleDelete();
        break;
      case 'search':
        await this.handleSearch();
        break;
      case 'help':
        this.showHelp();
        break;
      case 'exit':
        console.log('프로그램을 종료합니다.');
        return true;
      default:
        console.log('알 수 없는 명령어입니다.');
        break;
    }
    return false;
  }

  private async handleAdd(): Promise<void> {
    const title = await this.prompt('제목을 입력하세요: ');
    const content = await this.prompt('내용을 입력하세요: ');

    const result = this.postService.createPost(title, content);
    console.log(result.message);
  }

  private handleList(): void {
    const posts = this.postService.getAllPosts();

    if (posts.length === 0) {
      console.log('작성된 게시글이 없습니다.');
      return;
    }

    console.log('\n=== 게시글 목록 ===');
    console.log(this.formatter.formatMultiple(posts));
  }

  private async handleUpdate(): Promise<void> {
    const oldTitle = await this.prompt('수정할 게시글의 제목을 입력하세요: ');
    const newTitle = await this.prompt('새 제목을 입력하세요: ');
    const newContent = await this.prompt('새 내용을 입력하세요: ');

    const result = this.postService.updatePost(oldTitle, newTitle, newContent);
    console.log(result.message);
  }

  private async handleDelete(): Promise<void> {
    const title = await this.prompt('삭제할 게시글의 제목을 입력하세요: ');

    const result = this.postService.deletePost(title);
    console.log(result.message);
  }

  private async handleSearch(): Promise<void> {
    const keyword = await this.prompt('검색어를 입력하세요: ');

    const posts = this.postService.searchPosts(keyword);

    if (posts.length === 0) {
      console.log('검색 결과가 없습니다.');
      return;
    }

    console.log(`\n=== 검색 결과 (${posts.length}건) ===`);
    console.log(this.formatter.formatMultiple(posts));
  }

  private showHelp(): void {
    console.log(`
Commands:
  add    - Add a new post
  list   - List all posts
  update - Update a post
  delete - Delete a post
  search - Search posts
  help   - Show help message
  exit   - Exit the program
    `);
  }

  private prompt(query: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(query, resolve);
    });
  }
}
```

#### 11. 메인 파일 (DI Container 패턴)

**src/index.ts**
```typescript
import { PostRepository } from './repositories/PostRepository';
import { PostService } from './services/PostService';
import { PostValidator } from './services/PostValidator';
import { CLIInterface } from './cli/CLIInterface';
import { JsonStorageAdapter } from './adapters/JsonStorageAdapter';
import { DetailedPostFormatter } from './formatters/PostFormatter';
import { Post } from './models/Post';

/**
 * 의존성 주입 및 애플리케이션 초기화
 * 모든 의존성을 여기서 관리 (DI Container 역할)
 */
function main() {
  // Storage Adapter 생성
  const storageAdapter = new JsonStorageAdapter<ReturnType<Post['toJSON']>>(
    'posts.json'
  );

  // Repository 생성
  const repository = new PostRepository(storageAdapter);

  // Validator 생성
  const validator = new PostValidator();

  // Service 생성
  const service = new PostService(repository, validator);

  // Formatter 생성
  const formatter = new DetailedPostFormatter();

  // CLI 생성 및 시작
  const cli = new CLIInterface(service, formatter);
  cli.start();
}

main();
```

#### 12. 테스트 작성 (TypeScript)

**tests/models/Post.test.ts**
```typescript
import { Post } from '../../src/models/Post';

describe('Post', () => {
  describe('constructor', () => {
    test('should create a valid post', () => {
      const post = new Post('Test Title', 'Test Content');

      expect(post.title).toBe('Test Title');
      expect(post.content).toBe('Test Content');
      expect(post.createdAt).toBeInstanceOf(Date);
    });

    test('should throw error for empty title', () => {
      expect(() => new Post('', 'Content')).toThrow('제목은 비어있을 수 없습니다');
    });

    test('should throw error for empty content', () => {
      expect(() => new Post('Title', '')).toThrow('내용은 비어있을 수 없습니다');
    });

    test('should throw error for title longer than 100 characters', () => {
      const longTitle = 'a'.repeat(101);
      expect(() => new Post(longTitle, 'Content')).toThrow(
        '제목은 100자를 초과할 수 없습니다'
      );
    });
  });

  describe('matches', () => {
    test('should return true if title contains keyword', () => {
      const post = new Post('Test Title', 'Content');

      expect(post.matches('Test')).toBe(true);
      expect(post.matches('test')).toBe(true);
    });

    test('should return true if content contains keyword', () => {
      const post = new Post('Title', 'Test Content');

      expect(post.matches('Content')).toBe(true);
      expect(post.matches('content')).toBe(true);
    });

    test('should return false if keyword not found', () => {
      const post = new Post('Title', 'Content');

      expect(post.matches('Nonexistent')).toBe(false);
    });
  });

  describe('toJSON and fromJSON', () => {
    test('should serialize and deserialize correctly', () => {
      const post = new Post('Test', 'Content');
      const json = post.toJSON();

      expect(json.title).toBe('Test');
      expect(json.content).toBe('Content');
      expect(json.createdAt).toBeDefined();

      const reconstructed = Post.fromJSON(json);
      expect(reconstructed.title).toBe(post.title);
      expect(reconstructed.content).toBe(post.content);
    });
  });
});
```

**tests/services/PostService.test.ts**
```typescript
import { PostService } from '../../src/services/PostService';
import { PostValidator } from '../../src/services/PostValidator';
import { IPostRepository } from '../../src/interfaces/IPostRepository';
import { Post } from '../../src/models/Post';

describe('PostService', () => {
  let service: PostService;
  let mockRepository: jest.Mocked<IPostRepository>;
  let validator: PostValidator;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findByTitle: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    validator = new PostValidator();
    service = new PostService(mockRepository, validator);
  });

  describe('createPost', () => {
    test('should create a valid post', () => {
      mockRepository.findByTitle.mockReturnValue(undefined);

      const result = service.createPost('Test', 'Content');

      expect(result.success).toBe(true);
      expect(mockRepository.save).toHaveBeenCalled();
    });

    test('should reject empty title', () => {
      const result = service.createPost('', 'Content');

      expect(result.success).toBe(false);
      expect(result.message).toContain('제목');
    });

    test('should reject duplicate title', () => {
      const existingPost = new Post('Existing', 'Content');
      mockRepository.findByTitle.mockReturnValue(existingPost);

      const result = service.createPost('Existing', 'New Content');

      expect(result.success).toBe(false);
      expect(result.message).toContain('이미 존재');
    });
  });

  describe('searchPosts', () => {
    test('should return posts matching keyword', () => {
      const posts = [
        new Post('Test 1', 'Content 1'),
        new Post('Another', 'Test content'),
        new Post('Unrelated', 'Nothing here')
      ];
      mockRepository.findAll.mockReturnValue(posts);

      const results = service.searchPosts('Test');

      expect(results).toHaveLength(2);
      expect(results[0].title).toBe('Test 1');
      expect(results[1].content).toContain('Test');
    });
  });
});
```

#### 13. 커밋

```bash
git add .
git commit -m "refactor: OOP 원칙 적용 및 TypeScript 전환

- TypeScript 프로젝트 설정
- Post 엔티티 (캡슐화)
- 인터페이스 및 추상 클래스 (추상화, 상속)
- Storage Adapter (다형성)
- SOLID 원칙 적용
- PostValidator 추가 (SRP)
- PostFormatter 패턴 (OCP)
- 검색 기능 추가
- 전체 테스트 TypeScript로 전환"
```

---

**[다음 단계 계속...]**

이 가이드는 step-1과 step-2의 상세 구현 가이드입니다.
step-3 (MVC), step-4 (Clean Architecture), step-5 (Advanced Features)도 동일한 형식으로 작성할 수 있습니다.

각 단계를 완료하면 다음 단계로 넘어가면 됩니다.
