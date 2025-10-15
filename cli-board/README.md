# CLI Board

A simple CLI board program to manage posts.

## Installation

No installation needed. Just run the script with node.

## Usage

Run the program with the following command:

```bash
node index.js
```

The program will start in interactive mode, showing a menu of available commands.

### Commands

- `add`: Add a new post
- `list`: List all posts with their content
- `update`: Update a post's title and content
- `delete`: Delete a post
- `help`: Show help message
- `exit`: Exit the program

### Add MCP

```
claude mcp add serena --http http://serena:8080/mcp
```

#### 1. serena 실행 확인

`docker ps | grep serena `

#### 2. 로그 확인

`docker logs serena-mcp-server`

#### 3. Claude Code에서 MCP 서버 목록 확인

`claude mcp list`
