<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>React SPA - Livres</title>
    @viteReactRefresh
    @vite(['resources/js/react/main.jsx'])
</head>

<body style="margin:0;">
    <div style="position:fixed; top:16px; right:16px; z-index:9999; display:flex; gap:12px; font-family:system-ui, -apple-system, Segoe UI, Roboto, Arial;">
        <a href="/login" style="color:#111827; font-weight:600; text-decoration:none;">Login</a>
        <a href="/register" style="color:#111827; font-weight:600; text-decoration:none;">Register</a>
    </div>

    <div id="root"></div>
</body>
</html>
