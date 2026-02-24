# MongoDB Dual-Stack (双栈架构) 演示系统

这是一个展示如何利用 **MongoDB** 灵活性，通过两个完全异构的技术栈（Python/Django 和 Bun/Elysia）同时为同一个数据源提供服务的实战演示项目。

## 🚀 架构总览

本系统采用微服务化架构，所有组件均通过 Docker 容器化部署：

### 系统流程图

```mermaid
graph TD
    User([用户浏览器]) <-->|访问| FE[React 前端 - 5173]
    
    subgraph "后端服务层 (Dual-Stack)"
        FE <-->|REST API / JSON| DJ[Django Engine - 8000]
        FE <-->|REST API / JSON| EL[Elysia Core - 13000]
    end

    subgraph "持久化与管理"
        DJ <-->|PyMongo| DB[(MongoDB - 27017)]
        EL <-->|Bun MongoDB| DB
        ME[Mongo Express - 8081] -.->|管理界面| DB
    end

    style FE fill:#61dafb,stroke:#333,stroke-width:2px,color:#000
    style DJ fill:#092e20,stroke:#fff,stroke-width:2px,color:#fff
    style EL fill:#000,stroke:#fff,stroke-width:2px,color:#fff
    style DB fill:#47a248,stroke:#333,stroke-width:2px,color:#fff
    style User fill:#f9f,stroke:#333,stroke-width:2px
```

### 核心组件说明
- **前端可视化层**: React + Vite + Tailwind CSS (黑客工业风监控面板)
- **Python 后端**: Django REST Framework (DRF) + PyMongo
- **TS 后端**: Bun + ElysiaJS (高性能 IO & Swagger 自动文档)
- **持久化层**: MongoDB v7.0 (核心数据库)
- **管理层**: Mongo Express (Web 可视化管理后台)

## 🛠️ 技术栈详情

### Python 后端 (Django Engine)
- **位置**: `./python-demo`
- **特点**: 采用 Django REST Framework 构建，适合处理复杂业务逻辑、权限管理和大规模数据治理。
- **端口**: `8000`

### Bun 后端 (Elysia Core)
- **位置**: `./bun-demo`
- **特点**: 运行在 Bun 运行时，主打极致响应速度和全链路类型安全，集成 Swagger 自动文档。
- **端口**: `13000`

### 前端监控面板 (React Dashboard)
- **位置**: `./frontend`
- **特点**: 实时轮询双端数据，提供工业级 UI 视觉体验。
- **端口**: `5173`

## 📦 快速开始

### 1. 准备环境
确保您的系统中已安装：
- Docker
- Docker Compose

### 2. 启动系统
在项目根目录下执行：
```powershell
docker-compose up --build
```

### 3. 访问入口
- **监控面板**: [http://localhost:5173](http://localhost:5173)
- **Django API**: [http://localhost:8000/api/tasks/](http://localhost:8000/api/tasks/)
- **Elysia API**: [http://localhost:13000/tasks](http://localhost:13000/tasks)
- **Swagger 文档**: [http://localhost:13000/swagger](http://localhost:13000/swagger)
- **数据库管理**: [http://localhost:8081](http://localhost:8081) (账号: `user`, 密码: `pass`)

## 📋 规范与设计点

1. **跨域处理**: 双端后端均配置了 CORS，允许前端跨域请求。
2. **连接池管理**: 采用单例模式管理 MongoDB 连接，优化性能。
3. **端口避让**: 针对 Windows 环境，将 Bun 服务迁移至 `13000` 端口以避免冲突。
4. **双数据库隔离**: Django 使用 `django_db`，Elysia 使用 `elysia_db`，展示多库共存能力。

## 📝 许可证
MIT License
