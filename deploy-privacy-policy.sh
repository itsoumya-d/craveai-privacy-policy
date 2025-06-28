#!/bin/bash

echo "🚀 Deploying CraveAI Privacy Policy to GitHub..."

# Set repository details
REPO_NAME="craveai-privacy-policy"
GITHUB_USER="itsoumya-d"

# Add remote if not exists
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/${GITHUB_USER}/${REPO_NAME}.git

# Push to GitHub
echo "📤 Pushing to GitHub..."
git push -u origin main --force

# Check if push was successful
if [ $? -eq 0 ]; then
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "🌐 Your privacy policy will be live at:"
    echo "https://${GITHUB_USER}.github.io/${REPO_NAME}/"
    echo ""
    echo "📋 Use this URL in Google Play Console:"
    echo "https://${GITHUB_USER}.github.io/${REPO_NAME}/"
    echo ""
    echo "⚡ GitHub Pages may take 1-2 minutes to activate."
else
    echo "❌ Failed to push to GitHub. Please check repository exists."
fi
