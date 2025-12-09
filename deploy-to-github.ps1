<#
PowerShell helper script: copy and paste commands to initialize a git repo and push to GitHub.

Usage:
- Open PowerShell as your user and run this script from repository root OR copy-paste the commands below.
- Replace `YOUR_USERNAME` and `REPO_NAME` with your GitHub username and chosen repository name.
#>

cd "C:\Users\Dell\OneDrive\Desktop\my-portfolio"

# Initialize git if not already
if (-not (Test-Path .git)) {
    git init
}

git add --all
git commit -m "Initial portfolio commit" --allow-empty

# Set main branch and add remote (replace placeholders)
git branch -M main
Write-Host "Now add remote URL. Replace the placeholder below with your repo URL and run the next command if not already set."
Write-Host "Example: https://github.com/YOUR_USERNAME/REPO_NAME.git"

# Uncomment and edit the next line to add remote automatically
# git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

Write-Host "To push to GitHub, run (after adding remote): git push -u origin main"

Write-Host "If you named the repo YOUR_USERNAME.github.io and pushed to main, your site will be available at https://YOUR_USERNAME.github.io/"
