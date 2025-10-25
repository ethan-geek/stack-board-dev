# 🛠️ Dev Container 개발 가이드

## 📋 사전 요구사항

- Docker Desktop 설치
- Visual Studio Code + Dev Containers 확장

---

## 🚀 시작하기

### 1단계: 컨테이너 시작

1. VSCode에서 프로젝트 열기
2. 좌측 하단 초록색 버튼 클릭 (><)
3. "Reopen in Container" 선택
4. 초기화 완료 대기 (1-3분)

### 2단계: Claude Code 인증

#### 방법 A: 호스트에서 인증 (권장)

```bash
# 호스트 터미널에서 (컨테이너 밖)
claude-code auth login

# 브라우저가 자동으로 열림 → 로그인
# 인증 완료 후 컨테이너에서 자동으로 사용 가능

장점:
- 한 번 인증하면 모든 프로젝트에서 사용
- 컨테이너 재빌드 시에도 인증 유지

방법 B: 컨테이너 내부에서 인증

# 컨테이너 터미널에서 (VSCode 내부)
claude-code auth login

# 브라우저가 자동으로 열림 → 로그인
# 인증 정보가 호스트와 공유됨

3단계: 인증 확인

# 인증 상태 확인
claude-code auth status

# 출력 예시:
# ✓ Authenticated as: your-email@example.com
# ✓ Subscription: Claude Pro

4단계: Claude Code 사용

# 대화형 모드
claude-code chat

# 파일 생성 예시
claude-code ask "Node.js로 간단한 HTTP 서버 만들어줘"

---
🔐 인증 관리

인증 정보 위치

호스트: ~/.config/claude/session.json
컨테이너: /home/vscode/.config/claude/session.json (마운트됨)

인증 상태 확인

# 현재 인증 상태
claude-code auth status

# 인증 정보 파일 확인
ls -la ~/.config/claude/

로그아웃

# 호스트 또는 컨테이너 어디서든
claude-code auth logout

# 재인증 필요 시
claude-code auth login

인증 문제 해결

# 1. 인증 파일 삭제 후 재인증
rm -f ~/.config/claude/session.json
claude-code auth login

# 2. 구독 상태 확인
# https://claude.ai/settings/billing 방문

# 3. 호스트에서 재인증 시도
# 컨테이너 밖 터미널에서:
claude-code auth login
---
🔧 일반적인 작업

프로젝트 실행

cd cli-board
npm start

Serena MCP 상태 확인

# Health check
curl http://serena:8080/health

# 또는
docker logs serena-mcp-server

컨테이너 재시작

# VSCode 명령 팔레트 (Cmd/Ctrl + Shift + P)
> Dev Containers: Rebuild Container

---
🐛 디버깅

Claude Code가 Serena에 연결 안 됨

# 1. Serena 컨테이너 상태 확인
docker ps | grep serena

# 2. Serena 로그 확인
docker logs serena-mcp-server

# 3. 네트워크 연결 테스트
curl -v http://serena:8080/health

# 4. MCP 설정 확인
cat ~/.config/claude/mcp_settings.json

# .env 파일 확인
cat /workspace/.env

# 컨테이너 재시작 (설정 반영)
# VSCode: Dev Containers: Rebuild Container

포트 충돌

# 호스트에서 실행 중인 프로세스 확인
lsof -i :8080

# 충돌 프로세스 종료
kill -9 <PID>

---
📦 패키지 추가

cd cli-board
npm install <package-name>

# 컨테이너 재빌드 필요 없음 (node_modules는 볼륨으로 관리)

---
🔒 보안 체크리스트

- .env 파일이 .gitignore에 포함됨
- API 키가 코드에 하드코딩되지 않음
- .env.example만 Git에 커밋
- Serena 포트가 호스트에 노출되지 않음 (expose 사용)

---
🎯 성능 최적화 팁

파일 I/O 성능 향상 (macOS)

// devcontainer.json의 mounts에 consistency 옵션 추가됨
"consistency=cached"

Node modules 캐싱

# docker-compose.yml에 이미 설정됨
volumes:
- node_modules:/workspace/cli-board/node_modules

---
📚 추가 자료

- https://code.visualstudio.com/docs/devcontainers/containers
- https://docs.claude.com/claude-code
- https://github.com/oraios/serena
- https://docs.docker.com/compose/

---
🆘 문제 해결

문제가 해결되지 않으면:

1. 컨테이너 로그 확인: docker logs <container_name>
2. 컨테이너 재빌드: Dev Containers: Rebuild Container
3. Docker 초기화: docker system prune -a (주의: 모든 이미지 삭제)

---

## 📊 변경 사항 요약

| 파일 | 변경 타입 | 주요 내용 |
|------|----------|----------|
| **devcontainer.json** | 수정 | Tailwind 제거, gitconfig 경로 수정, 포트 활성화, 불필요한 feature 제거 |
| **docker-compose.yml** | 수정 | 포트를 expose로 변경, .env 지원, node_modules 볼륨 추가, healthcheck 개선 |
| **Dockerfile** | 수정 | 주석 제거, 개발 도구 추가, 레이어 최적화 |
| **postCreateCommand.sh** | 전면 수정 | Claude Code 설치, MCP 자동 설정, 연결 테스트, 상세 안내 |
| **.env.example** | 신규 생성 | API 키 템플릿 |
| **.gitignore** | 신규 생성 | 보안 파일 제외 |
| **DEVCONTAINER.md** | 신규 생성 | 개발 워크플로우 가이드 |
```
