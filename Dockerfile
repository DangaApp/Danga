# Build Frontend
FROM debian:latest as FLUTTER_BUILDER

RUN apt-get update

RUN apt-get install -y curl git wget unzip libgconf-2-4 gdb libstdc++6 libglu1-mesa fonts-droid-fallback lib32stdc++6 python3 sed

RUN apt-get clean

RUN git clone https://github.com/flutter/flutter.git /usr/local/flutter

ENV PATH="${PATH}:/usr/local/flutter/bin:/usr/local/flutter/bin/cache/dart-sdk/bin"

RUN flutter doctor -v

RUN flutter channel stable

RUN flutter upgrade

WORKDIR /usr/src/build

COPY frontend/ .

RUN flutter build web

# Build Backend
FROM node:16 as TS_BUILDER

WORKDIR /usr/src/build

COPY backend/package*.json .

RUN npm ci

COPY backend/ .

RUN npx tsc

# Copy build artifacts to runner
FROM node:16

# We don't need the standalone Chromium
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD true

# Install Google Chrome Stable and fonts
# Note: this installs the necessary libs to make the browser work with Puppeteer.
RUN apt-get update && apt-get install gnupg wget -y && \
  wget --quiet --output-document=- https://dl-ssl.google.com/linux/linux_signing_key.pub | gpg --dearmor > /etc/apt/trusted.gpg.d/google-archive.gpg && \
  sh -c 'echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google.list' && \
  apt-get update && \
  apt-get install google-chrome-stable -y --no-install-recommends && \
  rm -rf /var/lib/apt/lists/*

WORKDIR /usr/src/app

COPY backend/package*.json .

RUN npm ci --production

# Copy Backend code
COPY --from=TS_BUILDER /usr/src/build/dist .

# Copy Frontend code
COPY --from=FLUTTER_BUILDER /usr/src/build/build/web public_flutter/.

EXPOSE 5000

# CMD ["npm", "run", "runprod"]
CMD ["tail", "-f", "/dev/null"]


