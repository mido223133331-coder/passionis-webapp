param(
    [int]$Port = 8000
)

# Use the script's directory as the site root so the script can be invoked from any CWD
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $scriptDir
$pwd = Get-Location
$prefix = "http://localhost:$Port/"
Write-Host "Starting static server for folder:`n $pwd`nListening on $prefix" -ForegroundColor Cyan

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
try {
    $listener.Start()
} catch {
    Write-Error "Failed to start HttpListener. Try running PowerShell as Administrator or choose another port. Error: $_"
    exit 1
}

while ($listener.IsListening) {
    try {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response
        $rawPath = [System.Uri]::UnescapeDataString($req.Url.AbsolutePath)
        $localPath = $rawPath.TrimStart('/') -replace '/','\'
        if ([string]::IsNullOrEmpty($localPath)) { $localPath = 'index.html' }

        # Prevent Directory Traversal attack
        $filePath = Join-Path $pwd.Path $localPath
        $fullRoot   = (Get-Item $pwd.Path).FullName
        $fullTarget = (Get-Item -LiteralPath $filePath -ErrorAction SilentlyContinue)?.FullName

        if ($null -ne $fullTarget -and $fullTarget.StartsWith($fullRoot)) {
            if (Test-Path $filePath -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                switch ($ext) {
                    '.html' { $res.ContentType = 'text/html; charset=utf-8' }
                    '.htm'  { $res.ContentType = 'text/html; charset=utf-8' }
                    '.css'  { $res.ContentType = 'text/css; charset=utf-8' }
                    '.js'   { $res.ContentType = 'application/javascript' }
                    '.json' { $res.ContentType = 'application/json' }
                    '.png'  { $res.ContentType = 'image/png' }
                    '.jpg'  { $res.ContentType = 'image/jpeg' }
                    '.jpeg' { $res.ContentType = 'image/jpeg' }
                    '.gif'  { $res.ContentType = 'image/gif' }
                    '.svg'  { $res.ContentType = 'image/svg+xml' }
                    '.txt'  { $res.ContentType = 'text/plain; charset=utf-8' }
                    default { $res.ContentType = 'application/octet-stream' }
                }
                $bytes = [System.IO.File]::ReadAllBytes($filePath)
                $res.ContentLength64 = $bytes.Length
                $res.OutputStream.Write($bytes, 0, $bytes.Length)
            } else {
                $res.StatusCode = 404
                $body = "404 Not Found: $rawPath"
                $buf = [System.Text.Encoding]::UTF8.GetBytes($body)
                $res.ContentType = 'text/plain; charset=utf-8'
                $res.ContentLength64 = $buf.Length
                $res.OutputStream.Write($buf, 0, $buf.Length)
            }
        } else {
            $res.StatusCode = 403
            $body = "403 Forbidden"
            $buf = [System.Text.Encoding]::UTF8.GetBytes($body)
            $res.ContentType = 'text/plain; charset=utf-8'
            $res.ContentLength64 = $buf.Length
            $res.OutputStream.Write($buf, 0, $buf.Length)
        }
        $res.OutputStream.Close()
    } catch {
        try {
            if ($res -and $res.OutputStream) {
                $res.StatusCode = 500
                $body = "500 Internal Server Error"
                $buf = [System.Text.Encoding]::UTF8.GetBytes($body)
                $res.ContentType = 'text/plain; charset=utf-8'
                $res.ContentLength64 = $buf.Length
                $res.OutputStream.Write($buf, 0, $buf.Length)
                $res.OutputStream.Close()
            }
        } catch {}
        Write-Warning "Request handling error: $_"
    }
}
$listener.Stop()
$listener.Close()