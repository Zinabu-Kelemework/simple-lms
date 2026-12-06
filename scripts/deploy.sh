#!/bin/bash
set -e

REGION="us-easwt-1"
ACCOUNT_ID="329531723710"
REPO_URI="$ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/simple-lms"

echo "Authenticating EC2 with Amazon ECR..."
aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com

echo "Pulling latest image from ECR..."
docker pull $REPO_URI:latest

echo "Stopping existing container..."
docker stop simple-lms-prod || true
docker rm simple-lms-prod || true

echo "Starting updated LMS container..."
docker run -d -p 3000:3000 --name simple-lms-prod --restart always $REPO_URI:latest

echo "Deployment complete."