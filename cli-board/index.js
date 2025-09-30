
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const postsFilePath = path.join(__dirname, 'posts.json');

/**
 * Reads posts from posts.json file.
 * @returns {Array<Object>} Array of post objects.
 */
function readPosts() {
  try {
    const postsData = fs.readFileSync(postsFilePath, 'utf8');
    return JSON.parse(postsData);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

/**
 * Writes posts to posts.json file.
 * @param {Array<Object>} posts Array of post objects.
 */
function writePosts(posts) {
  fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2));
}

/**
 * Adds a new post.
 * @param {readline.Interface} rl The readline interface.
 */
async function addPost(rl) {
  const title = await question(rl, '제목을 입력하세요: ');
  const posts = readPosts();
  const existingPost = posts.find(post => post.title === title);
  if (existingPost) {
    console.log('오류: 동일한 제목의 게시글이 이미 존재합니다.');
    return;
  }
  const content = await question(rl, '내용을 입력하세요: ');
  posts.push({ title, content });
  writePosts(posts);
  console.log('새 게시글이 성공적으로 추가되었습니다!');
}

/**
 * Lists all posts with their content.
 */
function listPosts() {
  const posts = readPosts();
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
 * Updates a post.
 * @param {readline.Interface} rl The readline interface.
 */
async function updatePost(rl) {
  const title = await question(rl, '수정할 게시글의 제목을 입력하세요: ');
  const posts = readPosts();
  const postIndex = posts.findIndex(post => post.title === title);
  if (postIndex === -1) {
    console.log('오류: 해당 제목의 게시글을 찾을 수 없습니다.');
    return;
  }
  const newTitle = await question(rl, '새 제목을 입력하세요: ');
  const existingPost = posts.find(post => post.title === newTitle);
  if (existingPost) {
    console.log('오류: 동일한 제목의 게시글이 이미 존재합니다.');
    return;
  }
  const newContent = await question(rl, '새 내용을 입력하세요: ');
  posts[postIndex].title = newTitle;
  posts[postIndex].content = newContent;
  writePosts(posts);
  console.log('게시글이 성공적으로 수정되었습니다.');
}

/**
 * Deletes a post.
 * @param {readline.Interface} rl The readline interface.
 */
async function deletePost(rl) {
  const title = await question(rl, '삭제할 게시글의 제목을 입력하세요: ');
  const posts = readPosts();
  const filteredPosts = posts.filter(post => post.title !== title);
  if (posts.length === filteredPosts.length) {
    console.log('오류: 해당 제목의 게시글을 찾을 수 없습니다.');
    return;
  }
  writePosts(filteredPosts);
  console.log('게시글이 성공적으로 삭제되었습니다.');
}

/**
 * Shows help message.
 */
function showHelp() {
  console.log(`
  Commands:
    add - Add a new post
    list - List all posts
    update - Update a post
    delete - Delete a post
    help - Show help message
    exit - Exit the program
  `);
}

/**
 * Prompts a question to the user and returns the answer.
 * @param {readline.Interface} rl The readline interface.
 * @param {string} query The question to ask.
 * @returns {Promise<string>} The user's answer.
 */
function question(rl, query) {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log('Welcome to CLI Board!');

  while (true) {
    showHelp();
    const command = await question(rl, '명령어를 입력하세요: ');

    switch (command.trim()) {
      case 'add':
        await addPost(rl);
        break;
      case 'list':
        listPosts();
        break;
      case 'update':
        await updatePost(rl);
        break;
      case 'delete':
        await deletePost(rl);
        break;
      case 'help':
        showHelp();
        break;
      case 'exit':
        rl.close();
        return;
      default:
        console.log('알 수 없는 명령어입니다.');
        break;
    }
  }
}

main();
