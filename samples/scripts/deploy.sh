#!/usr/bin/env bash
# scripts/deploy.sh - the same commands for every CI/CD platform
# Usage: bash scripts/deploy.sh lint|whatif|deploy|smoke
set -euo pipefail

: "${RESOURCE_GROUP:?Set RESOURCE_GROUP}"   # fail fast if missing
: "${APP_NAME:?Set APP_NAME}"
ENVIRONMENT="${ENVIRONMENT:-dev}"
TEMPLATE="infra/main.bicep"
DEPLOYMENT="main-${ENVIRONMENT}"

case "${1:-}" in
  lint)    # syntax + linter check, no Azure login needed
    az bicep build --file "$TEMPLATE" --stdout > /dev/null
    echo "Bicep OK" ;;

  whatif)  # show what WOULD change, change nothing
    az deployment group what-if \
      --resource-group "$RESOURCE_GROUP" \
      --template-file "$TEMPLATE" \
      --parameters appName="$APP_NAME" environment="$ENVIRONMENT" ;;

  deploy)  # create or update the resources (idempotent)
    az deployment group create \
      --name "$DEPLOYMENT" \
      --resource-group "$RESOURCE_GROUP" \
      --template-file "$TEMPLATE" \
      --parameters appName="$APP_NAME" environment="$ENVIRONMENT" \
      --output table ;;

  smoke)   # read the output URL and check that the site answers
    URL=$(az deployment group show \
      --name "$DEPLOYMENT" --resource-group "$RESOURCE_GROUP" \
      --query properties.outputs.webAppUrl.value --output tsv)
    echo "Testing $URL"
    curl --fail --silent --show-error --retry 5 --retry-delay 10 \
      --output /dev/null "$URL"
    echo "Smoke test passed" ;;

  *) echo "Usage: $0 lint|whatif|deploy|smoke" >&2; exit 2 ;;
esac
