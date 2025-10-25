# #!/bin/bash

# # Exit immediately if a command exits with a non-zero status.
# set -ex

# # Install the latest version of npm
# npm install --global npm@latest

# # Install pnpm and set it up for zsh
# wget -qO- https://get.pnpm.io/install.sh | ENV="$HOME/.zshrc" SHELL="$(which zsh)" zsh -

# # Set pnpm environment variables for the current script session
# export PNPM_HOME="$HOME/.local/share/pnpm"
# export PATH="$PNPM_HOME:$PATH"

# # Add environment variables to ~/.zshrc to make them permanent (if not already present)
# if ! grep -q "PNPM_HOME" "$HOME/.zshrc"; then
#   echo 'export PNPM_HOME="$HOME/.local/share/pnpm"' >> "$HOME/.zshrc"
#   echo 'export PATH="$PNPM_HOME:$PATH"' >> "$HOME/.zshrc"
# fi

# # Install global packages using pnpm
# echo "Installing global packages: @anthropic-ai/claude-code and @google/gemini-cli..."
# pnpm add -g @anthropic-ai/claude-code
# # CRITICAL FIX: Corrected the typo from @@google to @google
# pnpm add -g @google/gemini-cli

# echo "postCreateCommand script finished successfully!"

#!/bin/bash

set -e  # 에러 발생 시 즉시 중단
set -x  # 실행 명령어 출력

echo "========================================="
echo "🚀 Dev Container 초기화 시작"
echo "========================================="

# 1. Claude Code 인증 상태 확인
echo ""
echo "🔐 Claude Code 인증 상태 확인..."
if [ -f ~/.config/claude/session.json ]; then
  echo "✅ Claude Code 구독 인증 세션 발견"
  echo "   (호스트의 인증 정보 사용 중)"
else
  echo "⚠️  Claude Code 인증 세션이 없습니다."
  echo ""
  echo "📌 초기 인증 방법:"
  echo "   1. 호스트 터미널에서 실행: claude-code auth login"
  echo "   2. 브라우저에서 로그인 완료"
  echo "   3. 컨테이너가 자동으로 인증 세션 공유"
  echo ""
  echo "   또는"
  echo ""
  echo "   1. 컨테이너 내부에서 실행: claude-code auth login"
  echo "   2. 브라우저에서 로그인 완료"
  echo "   3. 인증 정보가 호스트와 공유됨"
fi


# npm 최신 버전 설치
npm install --global npm@latest


# 프로젝트 의존성 설치
echo ""
echo "📦 프로젝트 의존성 설치 중..."
if [ -f "/workspace/$PROJECT_SUBDIR/package.json" ]; then
  cd /workspace/$PROJECT_SUBDIR
  npm install
  cd /workspace
  echo "✅ 의존성 설치 완료"
else
  echo "⚠️  package.json을 찾을 수 없습니다."
fi

# pnpm 설치 및 zsh 환경 변수 설정
wget -qO- https://get.pnpm.io/install.sh | ENV="$HOME/.zshrc" SHELL="$(which zsh)" zsh -

# pnpm 환경 변수 설정
export PNPM_HOME="$HOME/.local/share/pnpm"
export PATH="$PNPM_HOME:$PATH"

# 환경 변수를 ~/.zshrc에 추가 (중복 추가 방지)
if ! grep -q "PNPM_HOME" "$HOME/.zshrc"; then
  echo 'export PNPM_HOME="$HOME/.local/share/pnpm"' >> "$HOME/.zshrc"
  echo 'export PATH="$PNPM_HOME:$PATH"' >> "$HOME/.zshrc"
fi


# nx 및 claude-code 설치
echo "Installing global packages: @anthropic-ai/claude-code and @google/gemini-cli..."


pnpm add -g @anthropic-ai/claude-code
pnpm add -g @google/gemini-cli

 # Claude Code 설정 디렉토리 생성
echo ""
echo "⚙️  Claude Code 설정 디렉토리 생성 중..."
mkdir -p ~/.config/claude

# MCP 설정 파일 생성 (Serena)
echo ""
echo "🔧 MCP 설정 파일 생성 중..."

# 기존 mcp_settings.json이 있는지 확인
if [ -f ~/.config/claude/mcp_settings.json ]; then
  echo "⚠️  기존 MCP 설정 파일이 있습니다. 백업 생성 중..."
  cp ~/.config/claude/mcp_settings.json ~/.config/claude/mcp_settings.json.backup
fi

# Serena MCP 설정 생성
cat > ~/.config/claude/mcp_settings.json <<'EOF'
{
  "mcpServers": {
    "serena": {
      "type": "streamable-http",
      "url": "http://serena:8080",
      "timeout": 30000,
      "headers": {}
    }
  }
}
EOF
echo "✅ MCP 설정 완료 (http://serena:8080)"

# Serena 연결 테스트
echo ""
echo "🔌 Serena MCP 연결 테스트 중..."
MAX_RETRIES=30
RETRY_COUNT=0
while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
  if curl -f -s http://serena:8080/health > /dev/null 2>&1; then
    echo "✅ Serena MCP 연결 성공!"
    break
  else
    RETRY_COUNT=$((RETRY_COUNT+1))
    echo "⏳ Serena 대기 중... ($RETRY_COUNT/$MAX_RETRIES)"
    sleep 2
  fi
done

if [ $RETRY_COUNT -eq $MAX_RETRIES ]; then
  echo "❌ Serena MCP 연결 실패. 수동으로 확인이 필요합니다."
  echo "   디버그: docker logs serena-mcp-server"
fi

echo "postCreateCommand script finished successfully!"
