#!/bin/bash
set -e
cd client 
npm ci
npm run build
cd ..
npm ci
npm start