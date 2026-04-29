param(
  [string]$remote
)
if (-not (Test-Path .git)) {
  git init
  git add .
  git commit -m "Initial commit"
}
if ($remote) {
  try { git remote add origin $remote } catch { Write-Host 'Remote may already exist' }
  Write-Host "To push now: git push -u origin main"
} else {
  Write-Host "No remote provided. To publish manually:"
  Write-Host "  git remote add origin <your-repo-url>"
  Write-Host "  git push -u origin main"
}
