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
 * @param {string} title The title of the post.
 * @param {string} content The content of the post.
 */
function addPost(title, content) {
  const posts = readPosts();
  const existingPost = posts.find(post => post.title === title);
  if (existingPost) {
    console.log('오류: 동일한 제목의 게시글이 이미 존재합니다.');
    return;
  }
  posts.push({ title, content });
  writePosts(posts);
  console.log('새 게시글이 성공적으로 추가되었습니다!');
}

/**
 * Lists all posts.
 */
function listPosts() {
  const posts = readPosts();
  if (posts.length === 0) {
    console.log('작성된 게시글이 없습니다.');
    return;
  }
  posts.forEach((post, index) => {
    console.log(`${index + 1}. ${post.title}`);
  });
}

/**
 * Reads a post.
 * @param {string} title The title of the post to read.
 */
function readPost(title) {
  const posts = readPosts();
  const post = posts.find(post => post.title === title);
  if (!post) {
    console.log('오류: 해당 제목의 게시글을 찾을 수 없습니다.');
    return;
  }
  console.log(`제목: ${post.title}`);
  console.log(`내용: ${post.content}`);
}

/**
 * Updates a post.
 * @param {string} title The title of the post to update.
 * @param {string} newContent The new content of the post.
 */
function updatePost(title, newContent) {
  const posts = readPosts();
  const postIndex = posts.findIndex(post => post.title === title);
  if (postIndex === -1) {
    console.log('오류: 해당 제목의 게시글을 찾을 수 없습니다.');
    return;
  }
  posts[postIndex].content = newContent;
  writePosts(posts);
  console.log('게시글이 성공적으로 수정되었습니다.');
}

/**
 * Deletes a post.
 * @param {string} title The title of the post to delete.
 */
function deletePost(title) {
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
  Usage: node index.js [command] [options]

  Commands:
    add - Add a new post
    list - List all posts
    read - Read a post
    update - Update a post
    delete - Delete a post
    help - Show help message
    exit - Exit the program
  `);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function main() {
  showHelp();
  rl.on('line', (line) => {
    const [command, ...args] = line.trim().split(' ');
    switch (command) {
      case 'add':
        rl.question('제목을 입력하세요: ', (title) => {
          rl.question('내용을 입력하세요: ', (content) => {
            addPost(title, content);
            showHelp();
          });
        });
        break;
      case 'list':
        listPosts();
        showHelp();
        break;
      case 'read':
        rl.question('조회할 게시글의 제목을 입력하세요: ', (title) => {
          readPost(title);
          showHelp();
        });
        break;
      case 'update':
        rl.question('수정할 게시글의 제목을 입력하세요: ', (title) => {
          rl.question('새 내용을 입력하세요: ', (newContent) => {
            updatePost(title, newContent);
            showHelp();
          });
        });
        break;
      case 'delete':
        rl.question('삭제할 게시글의 제목을 입력하세요: ', (title) => {
          deletePost(title);
          showHelp();
        });
        break;
      case 'help':
        showHelp();
        break;
      case 'exit':
        rl.close();
        break;
      default:
        showHelp();
        break;
    }
  });

  rl.on('close', () => {
    console.log('프로그램을 종료합니다.');
    process.exit(0);
  });
}

main();