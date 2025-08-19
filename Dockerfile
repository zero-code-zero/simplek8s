# Dockerfile
# Node.js 18 버전 기반 이미지를 사용
FROM node:18-alpine

# 작업 디렉토리를 /app으로 설정
WORKDIR /app

# package.json, package-lock.json을 복사
COPY src/package*.json ./

# 의존성 패키지 설치
RUN npm install

# 애플리케이션 소스 코드 복사
COPY src/ .

# 8080 포트 노출
EXPOSE 8080

# 애플리케이션 실행
CMD [ "npm", "start" ]