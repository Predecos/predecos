FROM node:lts-slim

ENV BASE_DIRECTORY=/usr/src/app

WORKDIR $BASE_DIRECTORY

# TODO: Modify such that node modules are copied into dir. Add caching.

COPY src/ ./src

COPY package.json ./

COPY ./node_modules/@predecos/model ../model/
COPY ./node_modules/@predecos/util ../util/

RUN yarn install --verbose --force