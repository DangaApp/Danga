# Build typescript into javascript
FROM node:16 AS BUILDER

WORKDIR /usr/src/build

COPY package*.json .

RUN npm ci

COPY . .

RUN npx tsc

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

COPY package*.json .

RUN npm install --production

RUN chmod -R o+rwx node_modules/puppeteer/.local-chromium

COPY --from=BUILDER /usr/src/build/dist/* .

EXPOSE 5000

CMD ["npm", "run", "runprod"]