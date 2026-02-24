import { useState, useEffect } from 'react'
import { 
  Server, Database, Activity, Terminal, Plus, Trash2, 
  CheckCircle2, Circle, Info, BookOpen, Cpu, Globe, 
  ShieldCheck, Zap, Layers, RefreshCw
} from 'lucide-react'

interface Task {
  _id: string
  title: string
  completed: boolean
  description?: string
}

const DJANGO_URL = 'http://localhost:8000/api/tasks/'
const ELYSIA_URL = 'http://localhost:13000/tasks/'

function App() {
  const [djangoTasks, setDjangoTasks] = useState<Task[]>([])
  const [elysiaTasks, setElysiaTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'monitor' | 'docs'>('monitor')

  const fetchData = async () => {
    try {
      const [djangoRes, elysiaRes] = await Promise.all([
        fetch(DJANGO_URL).then(r => r.json()).catch(() => []),
        fetch(ELYSIA_URL).then(r => r.json()).catch(() => [])
      ])
      setDjangoTasks(djangoRes)
      setElysiaTasks(elysiaRes)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const timer = setInterval(fetchData, 5000)
    return () => clearInterval(timer)
  }, [])

  const createTask = async (backend: 'django' | 'elysia') => {
    const url = backend === 'django' ? DJANGO_URL : ELYSIA_URL
    const backendName = backend === 'django' ? 'Django (Python)' : 'Elysia (Bun)'
    const title = prompt(`请输入 ${backendName} 的任务标题:`)
    if (!title) return

    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, completed: false, description: '从仪表盘添加' })
    })
    fetchData()
  }

  const deleteTask = async (backend: 'django' | 'elysia', id: string) => {
    const url = backend === 'django' ? `${DJANGO_URL}${id}/` : `${ELYSIA_URL}${id}`
    await fetch(url, { method: 'DELETE' })
    fetchData()
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#e1e1e3] font-sans selection:bg-primary/30">
      {/* 背景特效 */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 space-y-10">
        {/* 导航栏 */}
        <nav className="flex items-center justify-between border-b border-white/5 pb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary blur-md opacity-20 animate-pulse" />
              <Database className="w-10 h-10 text-primary relative" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-white">
                MONGODB <span className="text-primary">双栈架构</span> 演示系统
              </h1>
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-[0.2em]">
                <Activity className="w-3 h-3 text-primary animate-pulse" />
                <span>企业级后端实时监控核心</span>
              </div>
            </div>
          </div>

          <div className="flex items-center bg-white/5 p-1 rounded-lg border border-white/10">
            <button 
              onClick={() => setActiveTab('monitor')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${activeTab === 'monitor' ? 'bg-primary text-black font-bold shadow-lg shadow-primary/20' : 'hover:bg-white/5'}`}
            >
              <Activity className="w-4 h-4" />
              <span>实时监控</span>
            </button>
            <button 
              onClick={() => setActiveTab('docs')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${activeTab === 'docs' ? 'bg-primary text-black font-bold shadow-lg shadow-primary/20' : 'hover:bg-white/5'}`}
            >
              <BookOpen className="w-4 h-4" />
              <span>功能文档</span>
            </button>
          </div>
        </nav>

        {activeTab === 'monitor' ? (
          <>
            {/* 状态概览 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={<Server className="text-blue-400" />} label="Django 接口" value="8000" status="运行中" />
              <StatCard icon={<Terminal className="text-yellow-400" />} label="Elysia 接口" value="13000" status="运行中" />
              <StatCard icon={<Database className="text-primary" />} label="MongoDB 集群" value="27017" status="稳定" />
              <StatCard icon={<Globe className="text-purple-400" />} label="管理面板" value="8081" status="需认证" />
            </div>

            {/* 服务列表 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Python 服务 */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                <div className="relative bg-[#0d0d0f] border border-white/5 rounded-2xl p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                        <Cpu className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">Django 引擎</h3>
                        <p className="text-xs text-muted-foreground">Python v3.11 · REST Framework</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => createTask('django')}
                      className="group/btn relative px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-lg transition-all"
                    >
                      <Plus className="w-5 h-5 text-blue-400 group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>

                  <div className="space-y-3 min-h-[300px]">
                    {djangoTasks.length > 0 ? (
                      djangoTasks.map(task => (
                        <TaskRow 
                          key={task._id} 
                          task={task} 
                          type="django" 
                          onDelete={() => deleteTask('django', task._id)} 
                        />
                      ))
                    ) : (
                      <EmptyState text="暂无 Django 任务记录" />
                    )}
                  </div>
                </div>
              </div>

              {/* Bun 服务 */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-yellow-500/20 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                <div className="relative bg-[#0d0d0f] border border-white/5 rounded-2xl p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                        <Zap className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">Elysia 核心</h3>
                        <p className="text-xs text-muted-foreground">Bun 运行时 · 极致性能</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => createTask('elysia')}
                      className="group/btn relative px-4 py-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-lg transition-all"
                    >
                      <Plus className="w-5 h-5 text-primary group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>

                  <div className="space-y-3 min-h-[300px]">
                    {elysiaTasks.length > 0 ? (
                      elysiaTasks.map(task => (
                        <TaskRow 
                          key={task._id} 
                          task={task} 
                          type="elysia" 
                          onDelete={() => deleteTask('elysia', task._id)} 
                        />
                      ))
                    ) : (
                      <EmptyState text="暂无 Elysia 任务记录" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <DocumentationView />
        )}

        {/* 页脚 */}
        <footer className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
              <span className="text-[10px] font-bold text-primary tracking-widest uppercase">系统在线</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-[10px] tracking-widest uppercase">
              <RefreshCw className="w-3 h-3 animate-spin-slow" />
              <span>轮询频率: 5000ms</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-bold">
            <span className="px-2 py-1 bg-white/5 rounded border border-white/10">版本 v1.2.0-PROD</span>
            <span className="px-2 py-1 bg-white/5 rounded border border-white/10">© 2026 MONGODB 双栈架构演示</span>
          </div>
        </footer>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, status }: { icon: React.ReactNode, label: string, value: string, status: string }) {
  return (
    <div className="bg-[#0d0d0f] border border-white/5 rounded-xl p-5 flex items-center justify-between hover:border-white/20 transition-all group">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">{label}</p>
          <p className="text-lg font-black text-white leading-none mt-1">端口:{value}</p>
        </div>
      </div>
      <span className="text-[8px] font-black bg-white/5 px-2 py-1 rounded text-primary border border-primary/20 tracking-widest">
        {status}
      </span>
    </div>
  )
}

function TaskRow({ task, type, onDelete }: { task: Task, type: 'django' | 'elysia', onDelete: () => void }) {
  const accentColor = type === 'django' ? 'text-blue-400' : 'text-primary'
  const bgAccent = type === 'django' ? 'bg-blue-400/5 hover:bg-blue-400/10' : 'bg-primary/5 hover:bg-primary/10'
  const borderAccent = type === 'django' ? 'hover:border-blue-400/30' : 'hover:border-primary/30'

  return (
    <div className={`flex items-center justify-between p-4 ${bgAccent} border border-white/5 rounded-xl transition-all ${borderAccent} group/row`}>
      <div className="flex items-center gap-4">
        {task.completed ? (
          <CheckCircle2 className={`w-5 h-5 ${accentColor}`} />
        ) : (
          <Circle className="w-5 h-5 text-muted-foreground group-hover/row:text-white transition-colors" />
        )}
        <div>
          <h4 className={`text-sm font-bold ${task.completed ? 'line-through text-muted-foreground' : 'text-white'}`}>
            {task.title}
          </h4>
          <p className="text-[10px] text-muted-foreground font-mono truncate max-w-[200px]">ID: {task._id}</p>
        </div>
      </div>
      <button 
        onClick={onDelete}
        className="opacity-0 group-hover/row:opacity-100 p-2 hover:bg-destructive/10 hover:text-destructive rounded-lg transition-all"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}

function EmptyState({ text = "暂无记录" }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full py-12 border-2 border-dashed border-white/5 rounded-2xl">
      <div className="p-4 bg-white/5 rounded-full mb-4">
        <Activity className="w-8 h-8 text-muted-foreground/30" />
      </div>
      <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-bold">{text}</p>
    </div>
  )
}

function DocumentationView() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="md:col-span-2 space-y-8">
        <div className="bg-[#0d0d0f] border border-white/5 rounded-2xl p-8 space-y-6">
          <h2 className="text-2xl font-black text-white flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-primary" />
            架构概览
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            本系统是一个展示 MongoDB 多后端适配能力的实战演示项目。通过 Docker 容器化技术，我们将两个完全异构的后端技术栈（Python/Django 与 Bun/Elysia）连接到同一个 MongoDB 数据库，实现了微服务化的数据治理模型。
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-blue-400">
                <Cpu className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Django 引擎 (Python)</span>
              </div>
              <p className="text-[11px] text-muted-foreground">采用 Django REST Framework 构建。适合处理复杂的业务流程、身份认证和大规模数据治理。代表了稳健的“重型”后端方案。</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-primary">
                <Zap className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">Elysia 核心 (Bun)</span>
              </div>
              <p className="text-[11px] text-muted-foreground">运行在 Bun 运行时之上。主打极致的响应速度和全链路类型安全，集成 Swagger 自动文档，代表了现代高性能 Web 开发趋势。</p>
            </div>
          </div>
        </div>

        <div className="bg-[#0d0d0f] border border-white/5 rounded-2xl p-8 space-y-6">
          <h2 className="text-2xl font-black text-white flex items-center gap-3">
            <Layers className="w-6 h-6 text-primary" />
            系统组件说明
          </h2>
          <div className="space-y-4">
            <DocItem title="MongoDB v7.0" desc="核心持久化存储，支持高并发读写，采用 admin/password123 认证模式。" />
            <DocItem title="Mongo Express" desc="数据库可视化 Web 管理界面，访问端口 8081。用户名：user / 密码：pass。" />
            <DocItem title="React 可视化面板" desc="即本页面，采用 5 秒自动轮询机制，实时聚合展示双端后端数据。" />
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 space-y-4">
          <h3 className="text-lg font-bold text-primary flex items-center gap-2">
            <Info className="w-5 h-5" />
            快速访问指南
          </h3>
          <ul className="space-y-4 font-mono text-xs">
            <li className="flex justify-between items-center pb-2 border-b border-white/5">
              <span className="text-muted-foreground">前端界面</span>
              <span className="text-white">localhost:5173</span>
            </li>
            <li className="flex justify-between items-center pb-2 border-b border-white/5">
              <span className="text-muted-foreground">Django API</span>
              <span className="text-white">localhost:8000</span>
            </li>
            <li className="flex justify-between items-center pb-2 border-b border-white/5">
              <span className="text-muted-foreground">Elysia API</span>
              <span className="text-white">localhost:13000</span>
            </li>
            <li className="flex justify-between items-center pb-2 border-b border-white/5">
              <span className="text-muted-foreground">接口文档</span>
              <span className="text-white">/swagger (Elysia)</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-muted-foreground">数据库管理</span>
              <span className="text-white">localhost:8081</span>
            </li>
          </ul>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <h3 className="text-lg font-bold text-white mb-4">技术栈</h3>
          <div className="flex flex-wrap gap-2">
            {['Bun', 'Python', 'Django', 'React', 'TypeScript', 'Tailwind', 'Docker', 'MongoDB'].map(tag => (
              <span key={tag} className="px-2 py-1 bg-white/5 rounded text-[10px] text-muted-foreground border border-white/10">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function DocItem({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex gap-4 p-4 hover:bg-white/5 rounded-xl transition-colors">
      <div className="mt-1">
        <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
      </div>
      <div>
        <h4 className="text-sm font-bold text-white mb-1">{title}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

export default App
