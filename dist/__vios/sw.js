/* vios 预览服务 —— 拦截 /__vios/ 前缀下的所有请求，转交给打开着对应虚拟系统卡片的页面进程处理。
   页面侧桥接在 src/lib/virtualos/previewServer.ts（BroadcastChannel 双向通信）。
   scope 由文件位置决定：/__vios/sw.js → scope /__vios/（GitHub Pages 子路径部署同样合法）。 */

const CHANNEL_NAME = 'vios-bridge';
const TIMEOUT_MS = 5000;

const pending = new Map();
let channel = null;

function getChannel() {
  if (!channel) {
    channel = new BroadcastChannel(CHANNEL_NAME);
    channel.addEventListener('message', (event) => {
      const data = event.data;
      if (!data || data.type !== 'vios-response' || data.id == null) return;
      const entry = pending.get(data.id);
      if (!entry) return;
      pending.delete(data.id);
      entry.resolve(data.payload || null);
    });
  }
  return channel;
}

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  let pathname;
  try {
    pathname = new URL(event.request.url).pathname;
  } catch {
    return;
  }
  if (!pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  event.respondWith(handle(event.request));
});

function requestPayload(id, message) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      if (pending.delete(id)) resolve(null);
    }, TIMEOUT_MS);
    pending.set(id, {
      resolve: (value) => {
        clearTimeout(timer);
        resolve(value);
      },
    });
    try {
      getChannel().postMessage(message);
    } catch {
      clearTimeout(timer);
      pending.delete(id);
      resolve(null);
    }
  });
}

async function handle(request) {
  let body = '';
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    try {
      body = await request.clone().text();
    } catch {
      body = '';
    }
  }

  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const payload = await requestPayload(id, {
    type: 'vios-fetch',
    id,
    url: request.url,
    method: request.method,
    headers: [...request.headers],
    body,
  });

  if (!payload) {
    return new Response('vios: 本地服务无响应（虚拟系统页未打开或超时）', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: { 'content-type': 'text/plain; charset=utf-8', 'x-vios': '1' },
    });
  }

  const headers = new Headers();
  for (const [key, value] of Object.entries(payload.headers || {})) {
    try {
      headers.set(key, String(value));
    } catch {
      /* 忽略非法 header */
    }
  }
  headers.set('x-vios', '1');
  if (!headers.has('cache-control')) headers.set('cache-control', 'no-store');

  const status =
    typeof payload.status === 'number' && payload.status >= 200 && payload.status <= 599
      ? payload.status
      : 200;
  return new Response(request.method === 'HEAD' ? null : typeof payload.body === 'string' ? payload.body : '', {
    status,
    headers,
  });
}
