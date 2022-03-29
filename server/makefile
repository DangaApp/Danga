docker:
	docker-compose -f docker-compose.yml -p audiobook-player up --build -d

docker-dev:
	docker-compose -f dev-docker-compose.yml -p dev-audiobook-player down && \
	docker-compose -f dev-docker-compose.yml -p dev-audiobook-player up --build -d