#!/bin/bash
# Deploy MEOK AI Labs MCP Servers to Azure Functions
set -e

RESOURCE_GROUP="meok-mcp-servers"
LOCATION="canadacentral"  # Canada-first strategy

echo "═══════════════════════════════════════════"
echo "  MEOK AI Labs — Azure Functions Deployment"
echo "═══════════════════════════════════════════"

# Create resource group
az group create -n $RESOURCE_GROUP -l $LOCATION

# Deploy infrastructure
az deployment group create \
  -g $RESOURCE_GROUP \
  -f infra/azure/main.bicep \
  --parameters prefix=meok-mcp

# Deploy each function
for dir in packages/*/; do
  PKG=$(basename "$dir")
  echo "Deploying $PKG..."
  (cd "$dir" && func azure functionapp publish "meok-mcp-$PKG" --node)
done

echo "✓ All 36 MCP servers deployed to Azure Functions"
echo "  Region: $LOCATION (Canada Central)"
echo "  Estimated cost: ~$5-15/mo at moderate usage"
