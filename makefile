docker:
	docker-compose -f docker-compose.yml -p danga up --build -d

docker2:
	docker-compose -f docker-compose.yml -p danga down && \
	docker-compose -f docker-compose.yml -p danga up --build -d