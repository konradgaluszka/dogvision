#!/usr/bin/env bash
set -euo pipefail

BUCKET_NAME=dogvision-s3

if [[ -z "${BUCKET_NAME}" ]]; then
  echo "Usage: $0 <s3-bucket-name>"
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cd "${ROOT_DIR}"

if [[ ! -d "out" ]]; then
  echo "Missing 'out' directory. Run: npm install && npm run build"
  exit 1
fi

aws s3 sync "${ROOT_DIR}/out" "s3://${BUCKET_NAME}" --delete

echo "Deployed to s3://${BUCKET_NAME}"
