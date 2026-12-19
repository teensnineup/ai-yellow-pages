import base64, hashlib, json, pathlib, subprocess, sys

# Deploy via per-file upload + SHA references: inlining every file into one
# --arguments-json exceeds the OS single-argument limit as the site grows.
root = pathlib.Path.home() / "workspace/ai-yellow-pages"
paths = ["package.json","vercel.json","public/index.html","public/style.css","public/app.js","api/listings.js","api/extract.js","api/edit.js","api/llms.js","api/discovery.js","api/biz.js","lib/store.js","lib/llms.js","api/report.js","lib/report-data.js","api/claim.js","public/claim.html","api/category.js","public/cef7953dd8128ddb374071cf4acdf9f6.txt","lib/ratelimit.js","api/guide.js","lib/guides.js","README.md"]

def call_tool(name, args):
    result = subprocess.run(
        ["/opt/hatch/bin/vercel", "call-tool", "--name", name,
         "--arguments-json", json.dumps(args, ensure_ascii=False)],
        capture_output=True, text=True, timeout=300)
    if result.returncode != 0:
        print(f"{name} failed:", result.stdout[:2000], result.stderr[:2000], file=sys.stderr)
        raise SystemExit(result.returncode)
    return result.stdout

files = []
for p in paths:
    data = (root / p).read_bytes()
    sha = hashlib.sha1(data).hexdigest()
    call_tool("upload_file", {
        "xVercelDigest": sha,
        "contentLength": len(data),
        "requestBody": base64.b64encode(data).decode(),
    })
    files.append({"file": p, "sha": sha, "size": len(data)})
    print("uploaded", p, len(data))

args = {"requestBody": {"name": "ai-yellow-pages", "project": "ai-yellow-pages",
        "target": "production", "files": files,
        "projectSettings": {"framework": None}}}
print(call_tool("create_deployment", args)[:6000])
