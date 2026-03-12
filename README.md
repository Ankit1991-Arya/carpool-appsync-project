# Carpool AppSync Sample (JavaScript)

This sample demonstrates a simple car pooling backend using:
- AWS AppSync (GraphQL API)
- DynamoDB
- Lambda microservice
- JavaScript resolvers

## Main Features
- Search rides
- Create ride
- Book ride

## Architecture
Client -> AppSync -> DynamoDB / Lambda

## Folders
schema/ : GraphQL schema
resolvers/ : AppSync JS resolvers
lambda/ : booking microservice
terraform/ : infrastructure setup
