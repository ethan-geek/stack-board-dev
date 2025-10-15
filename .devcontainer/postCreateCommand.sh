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

set -ex

# npm 최신 버전 설치
npm install --global npm@latest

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


echo "postCreateCommand script finished successfully!"
