docker:
	docker-compose -f docker-compose.yml -p danga up --build -d

docker2:
	docker-compose -f docker-compose.yml -p danga down && \
	docker-compose -f docker-compose.yml -p danga up --build -d

docker-dev:
	docker-compose -f dev-docker-compose.yml -p dev-danga up --build -d

docker-dev2:
	docker-compose -f dev-docker-compose.yml -p dev-danga down && \
	docker-compose -f dev-docker-compose.yml -p dev-danga up --build -d
