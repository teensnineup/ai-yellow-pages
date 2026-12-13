import json, pathlib, subprocess
root = pathlib.Path.home() / "workspace/ai-yellow-pages"
paths = ["package.json","vercel.json","public/index.html","public/style.css","public/app.js","api/listings.js","api/extract.js","api/edit.js","api/llms.js","api/discovery.js","api/biz.js","lib/store.js","lib/llms.js","api/report.js","lib/report-data.js","api/claim.js","public/claim.html","api/category.js","public/cef7953dd8128ddb374071cf4acdf9f6.txt","lib/ratelimit.js","api/guide.js","lib/guides.js","README.md"]
files = [{"file": p, "data": (root/p).read_text(), "encoding": "utf-8"} for p in paths]
args = {"requestBody": {"name": "ai-yellow-pages", "project": "ai-yellow-pages", "target": "production", "files": files, "projectSettings": {"framework": None}}}
result = subprocess.run(["/opt/hatch/bin/vercel","call-tool","--name","create_deployment","--arguments-json",json.dumps(args)], capture_output=True, text=True, timeout=300)
print(result.stdout[:6000])
print(result.stderr[:2000])
raise SystemExit(result.returncode)
