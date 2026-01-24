# .NET Minimal API Example

This example shows a minimal ASP.NET Core app that serves the static site (project root) and exposes `/api/health`.

Requirements: .NET 7 SDK installed.

Run:

```powershell
cd "c:\Users\حيكش\Desktop\Passionis marketing\examples\dotnet"
dotnet run
```

Then open `http://localhost:5000/` and health check at `http://localhost:5000/api/health`.

Note: The example attempts to serve static files from the repository root; running from the `examples/dotnet` folder with `dotnet run` will host the site files one level up. Adjust paths if needed.
