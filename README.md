# DevFest 2025 HZ - Workshop 静态网站

这是一个为 DevFest 2025 杭州 Workshop 创建的静态网站，主题是 Chrome DevTools MCP Server。

## 如何部署到 GitHub Pages

您可以按照以下步骤将此网站免费部署到 GitHub Pages。

### 1. 创建一个新的 GitHub 仓库

1.  登录您的 GitHub 账号。
2.  点击右上角的 "+" 图标，选择 "New repository"。
3.  为您的仓库命名，例如 `devfest-workshop-site`。
4.  确保仓库是 "Public" (公开) 的。
5.  点击 "Create repository"。

### 2. 上传文件到您的仓库

1.  在您的本地项目文件夹中，初始化 Git：
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```

2.  将您的本地仓库与远程 GitHub 仓库关联起来 (请将 `<Your-Username>` 和 `<Your-Repository-Name>` 替换为您的实际信息):
    ```bash
    git remote add origin https://github.com/<Your-Username>/<Your-Repository-Name>.git
    git branch -M main
    git push -u origin main
    ```

### 3. 启用 GitHub Pages

1.  在您的 GitHub 仓库页面，点击 "Settings" (设置) 选项卡。
2.  在左侧菜单中，选择 "Pages"。
3.  在 "Build and deployment" 部分，"Source" (源) 选择 "Deploy from a branch" (从分支部署)。
4.  在 "Branch" (分支) 部分，选择 `main` 分支和 `/(root)` 文件夹。
5.  点击 "Save"。

几分钟后，您的网站就会部署成功。您将在同一页面上看到您的网站链接，格式通常是 `https://<Your-Username>.github.io/<Your-Repository-Name>/`。

---

祝贺您！您的 DevFest Workshop 网站现在已经成功上线了。
