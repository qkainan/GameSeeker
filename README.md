# GameSeeker · 寻游

帮助玩家按当下的心情、平台和游戏偏好选游戏。当前有 18 款人工编辑样例，支持专题浏览、组合搜索、随机挑选与详情。封面从 Steam 加载，获取与评价跳转至商店。暂未同步实时数据或接入模型。详见[开发路线](TODO.md)。

## 本地开发

环境要求为 Python 3.11+、uv 和 Node.js 22.12+。从仓库根目录分别打开两个终端。

### 后端

```powershell
cd backend
uv sync
uv run python -m pytest
uv run uvicorn app.main:app --reload
```

访问 http://127.0.0.1:8000/docs 查看接口。健康检查为 GET /api/v1/health。

### 前端

```powershell
cd frontend
npm install
npm run dev
```

打开 Vite 打印的地址，默认 http://localhost:5173 。输入“合作 解谜”应只显示《双人成行》。使用 npm run build 构建静态资源。开发环境由 Vite 将 /api 代理到本机 8000 端口，生产部署需配置同源反向代理。

## 模块

- backend/app/api 负责 HTTP 参数校验与响应契约。
- backend/app/catalog 负责游戏数据和检索逻辑。
- frontend/src/api 负责调用后端。
- frontend/src/features 负责搜索交互。

首次安装后请保留 uv.lock 和 package-lock.json，便于复现依赖版本。
