window.CFG = {
 "name": "Renz",
 "accent": "#F59E0B",
 "accent2": "#EF4444",
 "arch": {
  "cols": [
   [
    {
     "t": "React + Redux",
     "s": "chat · file tree"
    },
    {
     "t": "Monaco editor",
     "s": "live code view"
    }
   ],
   [
    {
     "t": "SSE stream",
     "s": "token by token"
    }
   ],
   [
    {
     "t": "Express backend",
     "s": "API key · rate limit"
    },
    {
     "t": "Streaming XML parser",
     "s": "files as they finish"
    }
   ],
   [
    {
     "t": "LLM",
     "s": "Ollama · auto-continue"
    },
    {
     "t": "WebContainer",
     "s": "npm install + dev in browser"
    }
   ]
  ],
  "edges": [
   [
    "React + Redux",
    "SSE stream"
   ],
   [
    "SSE stream",
    "Express backend"
   ],
   [
    "Express backend",
    "LLM"
   ],
   [
    "Express backend",
    "Streaming XML parser"
   ],
   [
    "Streaming XML parser",
    "WebContainer"
   ],
   [
    "Monaco editor",
    "SSE stream"
   ]
  ]
 },
 "decisions": [
  {
   "t": "Stream, don't wait",
   "b": "Tokens arrive over SSE and an incremental parser finalises each file the moment it completes."
  },
  {
   "t": "Templates first",
   "b": "Every project starts from a known-good React or Node template, so the model writes the app, not boilerplate."
  },
  {
   "t": "Run code in the browser",
   "b": "WebContainers install and serve the app client-side: no server sandboxes to secure or pay for."
  }
 ],
 "stack": [
  "React",
  "TypeScript",
  "Redux Toolkit",
  "Monaco",
  "Express",
  "Server-Sent Events",
  "Ollama",
  "WebContainers"
 ],
 "metrics": [],
 "skills": [
  "LLM application engineering",
  "Streaming protocols",
  "Developer tooling",
  "Parsing untrusted output"
 ],
 "person": {
  "name": "Monish Puttu",
  "role": "Software engineer · full-stack, AI & ML systems",
  "links": [
   "github.com/monishputtu",
   "monishputtu.com"
  ],
  "status": "Open to opportunities"
 }
};
