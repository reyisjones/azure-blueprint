// infra/main.bicep - a small, complete web workload
targetScope = 'resourceGroup'

@description('Short prefix for every resource name (3-12 letters).')
@minLength(3)
@maxLength(12)
param appName string

@allowed([
  'dev'
  'test'
  'prod'
])
param environment string = 'dev'

param location string = resourceGroup().location

var suffix = uniqueString(resourceGroup().id)
var tags = {
  app: appName
  env: environment
}

// 1. Log Analytics: the place where all logs are stored
resource logs 'Microsoft.OperationalInsights/workspaces@2023-09-01' = {
  name: 'log-${appName}-${environment}'
  location: location
  tags: tags
  properties: {
    sku: {
      name: 'PerGB2018'
    }
    retentionInDays: 30
  }
}

// 2. Application Insights: app telemetry, linked to Log Analytics
resource insights 'Microsoft.Insights/components@2020-02-02' = {
  name: 'appi-${appName}-${environment}'
  location: location
  tags: tags
  kind: 'web'
  properties: {
    Application_Type: 'web'
    WorkspaceResourceId: logs.id
  }
}

// 3. Storage account: files and blobs (name must be lowercase, max 24 chars)
resource storage 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: take('st${toLower(appName)}${suffix}', 24)
  location: location
  tags: tags
  sku: {
    name: 'Standard_LRS'
  }
  kind: 'StorageV2'
  properties: {
    minimumTlsVersion: 'TLS1_2'
    allowBlobPublicAccess: false
    supportsHttpsTrafficOnly: true
  }
}

// 4. App Service plan: the Linux server capacity
resource plan 'Microsoft.Web/serverfarms@2023-12-01' = {
  name: 'asp-${appName}-${environment}'
  location: location
  tags: tags
  kind: 'linux'
  sku: {
    name: 'B1'
  }
  properties: {
    reserved: true
  }
}

// 5. Web app: runs on the plan, sends telemetry to App Insights
resource web 'Microsoft.Web/sites@2023-12-01' = {
  name: 'app-${appName}-${environment}-${suffix}'
  location: location
  tags: tags
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    serverFarmId: plan.id
    httpsOnly: true
    siteConfig: {
      linuxFxVersion: 'NODE|20-lts'
      minTlsVersion: '1.2'
      ftpsState: 'Disabled'
      appSettings: [
        {
          name: 'APPLICATIONINSIGHTS_CONNECTION_STRING'
          value: insights.properties.ConnectionString
        }
      ]
    }
  }
}

output webAppName string = web.name
output webAppUrl string = 'https://${web.properties.defaultHostName}'
