#!/bin/sh
PORT=8080
ROOT="$(cd "$(dirname "$0")" && pwd)"

# kill any previous instance on this port
lsof -ti tcp:$PORT | xargs kill -9 2>/dev/null

echo "Serving $ROOT on http://localhost:$PORT"
echo "Press Ctrl-C to stop."

# open browser after a short delay so the server is up
# (set NO_OPEN=1 to skip)
(sleep 0.4 && [ -z "$NO_OPEN" ] && open "http://localhost:$PORT") &

# serve with caching disabled so edits always show up on a normal refresh
cd "$ROOT" && python3 -c '
import http.server, sys
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
http.server.test(HandlerClass=H, port=int(sys.argv[1]))
' $PORT
