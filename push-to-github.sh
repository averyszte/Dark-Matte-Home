#!/bin/bash
set -e

REPO_URL="https://averyszte:${GITHUB_PERSONAL_ACCESS_TOKEN}@github.com/averyszte/studio-homepage.git"

echo "Adding GitHub remote..."
git remote add origin "$REPO_URL" 2>/dev/null || git remote set-url origin "$REPO_URL"

echo "Pushing to GitHub..."
git push -u origin main

echo ""
echo "Done! Your project is live at:"
echo "https://github.com/averyszte/studio-homepage"
