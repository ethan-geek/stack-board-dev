# FROM mcr.microsoft.com/devcontainers/base:ubuntu

# RUN apt update
# RUN apt install -y pkg-config

FROM mcr.microsoft.com/devcontainers/base:ubuntu

# 비대화형 모드 설정
ARG DEBIAN_FRONTEND=noninteractive
# 필수 패키지 설치
# 필수 패키지 설치 및 캐시 정리
  RUN apt-get update && \
      apt-get install -y --no-install-recommends \
          # 기본 도구
          pkg-config \
          ca-certificates \
          curl \
          wget \
          git \
          # 네트워크 디버깅
          net-tools \
          iputils-ping \
          # 텍스트 편집
          vim \
          nano && \
      # apt 캐시 정리로 이미지 크기 감소
      rm -rf /var/lib/apt/lists/*
