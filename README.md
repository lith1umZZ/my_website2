# Cool Music Site (示例)

这是一个示例项目骨架：Next.js + Tailwind + Supabase，展示深蓝 + 霓虹风格、博客、登录和管理员上传音乐的基本页面。

快速上手

1. 安装依赖

```bash
npm install
```

2. 本地开发

```bash
npm run dev
# 通常使用 http://localhost:3000，若端口被占用可能是 3001
```

3. 可选环境变量（推荐）

在项目根目录创建 `.env.local`：

```
ADMIN_SECRET=devsecret
DEV_SAMPLE_TRACKS=true
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

- `ADMIN_SECRET`：用于管理员登录（开发示例）。
- `DEV_SAMPLE_TRACKS=true`：在未配置 Supabase 时启用示例曲目，便于本地开发。

管理员页面

- 访问 `/admin`。输入 `ADMIN_SECRET` 并点击登录，登录后页面会显示上传/删除控件。
- 上传功能需要 Supabase 配置；如果未配置，会显示友好提示。

测试脚本

- `scripts/autoCheck.js`：自动化检查登录、状态、删除、登出流程（使用示例曲目）。

部署

- 将仓库推到 GitHub，并在 Vercel 中导入仓库。
- 在 Vercel 的环境变量设置中填入 `NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`、`ADMIN_SECRET` 等。

注意

- 本示例在未配置 Supabase 时使用样例曲目并对上传行为进行提示。生产环境请替换为更安全的管理员认证方案（示例使用的 `ADMIN_SECRET` 不适合生产）。

推送到 GitHub 并在 Vercel 部署（快速指南）

1. 在本地准备并提交代码：

```powershell
# 如果尚未初始化仓库并提交
.\scripts\git-publish.ps1
# 或手动运行：
git init
git add .
git commit -m "Initial commit"
```

2. 在 GitHub 新建仓库，然后添加远程并推送：

```powershell
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. 在 Vercel 中导入仓库：

- 登录 Vercel，选择“Import Project”，从 GitHub 选择刚刚推送的仓库。
- 在部署设置中加入环境变量： `NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`、`ADMIN_SECRET`（若需要）。
- 点击部署，Vercel 会自动构建并发布站点。

4. 可选：在 GitHub 仓库中启用分支保护或 CI（已添加 `.github/workflows/ci.yml` 用于构建+测试）。

如果你要我代为将仓库推到远程（我可以生成 `git` 命令和步骤），或要我生成更详细的 Vercel `vercel.json` 环境映射规则，告诉我即可。

