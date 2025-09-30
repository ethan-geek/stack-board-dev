# FROM mcr.microsoft.com/devcontainers/base:ubuntu

# RUN apt update
# RUN apt install -y pkg-config

FROM mcr.microsoft.com/devcontainers/base:ubuntu

ARG DEBIAN_FRONTEND=noninteractive
RUN apt-get update \
 && apt-get install -y --no-install-recommends pkg-config ca-certificates curl \
 && rm -rf /var/lib/apt/lists/*
