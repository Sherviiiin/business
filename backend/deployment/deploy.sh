#!/bin/bash

# Check command line argument
ACTION=${1:-up}  # Default to 'up' if no argument provided

case "$ACTION" in
  up)
    docker compose -f docker-compose.yml \
                  -f ../infra/api-gateway/docker-compose.yml \
                  -f ../services/iam_service/docker-compose.yml \
                  -f ../services/media_service/docker-compose.yml \
                  up -d --build
    ;;
  down)
    docker compose -f docker-compose.yml \
                  -f ../infra/api-gateway/docker-compose.yml \
                  -f ../services/iam_service/docker-compose.yml \
                  -f ../services/media_service/docker-compose.yml \
                  down
    ;;
  *)
    echo "Usage: $0 {up|down}"
    exit 1
    ;;
esac