import { useMemo, useState } from 'react';
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, Box, Check,
  CheckCircle2, ChevronDown, CircleDot, Clock3, Cloud, Code2, Command,
  Cpu, Database, ExternalLink, GitBranch, GitCommitHorizontal, GitPullRequest,
  HardDrive, LayoutDashboard, Menu, MoreHorizontal, Play, Plus, RefreshCw,
  Rocket, Search, Server, Settings, ShieldCheck, Terminal, Wifi, X, Zap
} from 'lucide-react';

const initialDeploys = [
  { app:'api-gateway', env:'production', branch:'main', version:'v2.8.1', status:'Success', ago:'4 min ago', commit:'a81f2c9', author:'AM' },
  { app:'web-frontend', env:'staging', branch:'release/v1.9', version:'v1.9.0-rc2', status:'Running', ago:'12 min ago', commit:'f4d8a21', author:'SK' },
  { app:'auth-service', env:'production', branch:'main', version:'v3.2.0', status:'Success', ago:'38 min ago', commit:'9bc31e4', author:'AM' },
  { app:'worker-jobs', env:'production', branch:'hotfix/queue', version:'v1.4.6', status:'Failed', ago:'1 hr ago', commit:'6de02ab', author:'RJ' },
];
const services = [
  {name:'API Gateway',sub:'api-gateway.prod',status:'Operational',uptime:'99.99%',latency:'42 ms',icon:Cloud,color:'violet'},
  {name:'Web Frontend',sub:'web-frontend.prod',status:'Operational',uptime:'99.98%',latency:'86 ms',icon:Code2,color:'blue'},
  {name:'PostgreSQL',sub:'postgres-primary-01',status:'Operational',uptime:'99.95%',latency:'12 ms',icon:Database,color:'green'},
  {name:'Background Workers',sub:'worker-pool.prod',status:'Degraded',uptime:'98.72%',latency:'248 ms',icon:Cpu,color:'orange'},
];
const initialAlerts = [
  {level:'warning',title:'Worker queue latency is elevated',detail:'worker-pool.prod · p95 above 200ms',time:'8 minutes ago'},
  {level:'info',title:'Staging deployment completed',detail:'web-frontend · release/v1.9',time:'21 minutes ago'},
  {level:'critical',title:'Container restart threshold reached',detail:'worker-03 · 5 restarts in 10 minutes',time:'46 minutes ago'},
];
const chartData = [34,42,38,55,48,62,52,70,58,66,61,78,68,82,74,88,72,80,69,91,77,84,73,96];

function Sparkline({values, color='currentColor'}) {
  const max=Math.max(...values), min=Math.min(...values);
  const pts=values.map((v,i)=>`${(i/(values.length-1))*240},${38-((v-min)/(max-min||1))*30}`).join(' ');
  return <svg viewBox="0 0 240 44" preserveAspectRatio="none" className="spark"><defs><linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity=".22"/><stop offset="100%" stopColor={color} stopOpacity="0"/></linearGradient></defs><polygon points={`0,44 ${pts} 240,44`} fill="url(#sparkFill)"/><polyline points={pts} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function App(){
  const [active,setActive]=useState('Overview');
  const [deploys,setDeploys]=useState(initialDeploys);
  const [alerts,setAlerts]=useState(initialAlerts);
  const [search,setSearch]=useState('');
  const [running,setRunning]=useState(false);
  const [showDeploy,setShowDeploy]=useState(false);
  const [serviceFilter,setServiceFilter]=useState('All services');
  const [toast,setToast]=useState('');
  const [mobileNav,setMobileNav]=useState(false);
  const filtered=useMemo(()=>deploys.filter(d=>`${d.app} ${d.env} ${d.branch} ${d.status}`.toLowerCase().includes(search.toLowerCase())),[deploys,search]);
  const notify=(msg)=>{setToast(msg);setTimeout(()=>setToast(''),2600)};
  const triggerDeploy=()=>{
    setRunning(true);setShowDeploy(false);
    const item={app:'web-frontend',env:'staging',branch:'feature/dashboard-ui',version:'build-'+Math.floor(1000+Math.random()*9000),status:'Running',ago:'Just now',commit:'c92f7a1',author:'YOU'};
    setDeploys(prev=>[item,...prev]);
    notify('Deployment pipeline triggered');
    setTimeout(()=>{setDeploys(prev=>prev.map((d,i)=>i===0?{...d,status:'Success',ago:'Just now'}:d));setRunning(false);notify('Deployment completed successfully');},4500);
  };
  const nav=[['Overview',LayoutDashboard],['Deployments',Rocket],['Infrastructure',Server],['Monitoring',Activity],['Logs',Terminal]];
  const title=active==='Overview'?'Command center':active;
  return <div className="app">
    <aside className={`sidebar ${mobileNav?'show':''}`}>
      <div className="brand"><div className="brand-icon"><Activity size={19}/></div><span>ops<span className="brand-light">pulse</span></span><span className="brand-tag">BETA</span></div>
      <div className="workspace-switch"><div className="workspace-avatar">W</div><div><b>Webanix Workspace</b><small>Engineering team</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">PLATFORM</div>
      {nav.map(([label,Icon])=><button key={label} className={`nav-link ${active===label?'selected':''}`} onClick={()=>{setActive(label);setMobileNav(false)}}><Icon size={17}/><span>{label}</span>{label==='Deployments'&&<em>{deploys.length}</em>}</button>)}
      <div className="nav-label second">CONFIGURATION</div>
      <button className="nav-link" onClick={()=>notify('Environment settings are demo-only')}><Cloud size={17}/><span>Environments</span></button>
      <button className="nav-link" onClick={()=>notify('Settings are demo-only')}><Settings size={17}/><span>Settings</span></button>
      <div className="sidebar-bottom">
        <div className="usage-card"><div className="usage-head"><span>Monthly build minutes</span><span>68%</span></div><div className="usage-bar"><i/></div><small>6,820 of 10,000 minutes used</small></div>
        <div className="user-card"><div className="user-avatar">AB</div><div><b>Altaf Bagwan</b><small>DevOps Engineer</small></div><MoreHorizontal size={18}/></div>
      </div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="top-left"><button className="mobile-menu" onClick={()=>setMobileNav(!mobileNav)}><Menu size={20}/></button><div className="crumb">Workspace <span>/</span> <b>{title}</b></div></div><div className="top-right"><div className="region"><span className="green-dot"/> ap-south-1 <ChevronDown size={13}/></div><button className="top-icon" onClick={()=>notify('You are all caught up')}><Bell size={17}/><i/></button><div className="top-avatar">AB</div></div></header>
      <div className="page">
        <div className="page-heading"><div><div className="overline"><span className="pulse-dot"/> LIVE SYSTEM OVERVIEW <span className="overline-sep">·</span> UPDATED JUST NOW</div><h1>{title}<span className="heading-period">.</span></h1><p>Your infrastructure at a glance. Ship with confidence.</p></div><div className="heading-actions"><button className="outline-btn" onClick={()=>notify('Metrics refreshed')}><RefreshCw size={15}/> Refresh</button><button className="primary-btn" onClick={()=>setShowDeploy(true)}><Play size={15} fill="currentColor"/> New deployment</button></div></div>

        <div className="metric-grid">
          <div className="metric-card"><div className="metric-head"><span>Uptime</span><div className="metric-icon green"><Activity size={17}/></div></div><div className="metric-value">99.98<span>%</span></div><div className="metric-bottom"><span className="trend up"><ArrowUpRight size={13}/> 0.04%</span><span>vs last 30 days</span></div><div className="metric-chart green-chart"><Sparkline values={chartData.slice(0,18)} color="#35c69a"/></div></div>
          <div className="metric-card"><div className="metric-head"><span>Active deployments</span><div className="metric-icon purple"><Rocket size={17}/></div></div><div className="metric-value">{deploys.length.toString().padStart(2,'0')}<small> runs</small></div><div className="metric-bottom"><span className="trend up"><ArrowUpRight size={13}/> 12.8%</span><span>this week</span></div><div className="metric-chart purple-chart"><Sparkline values={chartData.slice(3,21)} color="#9277ff"/></div></div>
          <div className="metric-card"><div className="metric-head"><span>Avg. response time</span><div className="metric-icon blue"><Zap size={17}/></div></div><div className="metric-value">128<small> ms</small></div><div className="metric-bottom"><span className="trend down"><ArrowDownRight size={13}/> 8.2%</span><span>faster this week</span></div><div className="metric-chart blue-chart"><Sparkline values={[82,77,80,69,74,62,66,58,64,52,55,48,51,42,45,37,40,34]} color="#55a9ff"/></div></div>
          <div className="metric-card"><div className="metric-head"><span>Error rate</span><div className="metric-icon orange"><AlertTriangle size={17}/></div></div><div className="metric-value">0.12<span>%</span></div><div className="metric-bottom"><span className="trend up"><ArrowDownRight size={13}/> 0.03%</span><span>within SLO target</span></div><div className="metric-chart orange-chart"><Sparkline values={[82,75,79,62,68,56,61,50,55,44,48,39,42,31,36,28,30,24]} color="#f0a65b"/></div></div>
        </div>

        <div className="content-grid">
          <section className="panel deploy-panel"><div className="panel-heading"><div><div className="panel-title">Recent deployments <span className="live-label">LIVE</span></div><p>Track releases across your environments</p></div><button className="text-btn" onClick={()=>setActive('Deployments')}>View all <ExternalLink size={13}/></button></div>
            <div className="table-toolbar"><div className="search-input"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search deployments..." /></div><button className="filter-btn"><span className="filter-dot"/> All environments <ChevronDown size={13}/></button></div>
            <div className="table-wrap"><table><thead><tr><th>APPLICATION</th><th>VERSION</th><th>ENVIRONMENT</th><th>STATUS</th><th>TRIGGERED</th><th></th></tr></thead><tbody>{filtered.map((d,i)=><tr key={d.commit+i}><td><div className="app-name"><div className="app-symbol"><Box size={15}/></div><div><b>{d.app}</b><small><GitCommitHorizontal size={12}/> {d.commit}</small></div></div></td><td><span className="version">{d.version}</span></td><td><span className={`env-badge ${d.env}`}>{d.env}</span></td><td><span className={`status ${d.status.toLowerCase()}`}><i/>{d.status}</span></td><td className="time-cell">{d.ago}</td><td><button className="more-btn" onClick={()=>notify(`${d.app}: ${d.status}`)}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="no-results">No deployments match your search.</div>}</div>
            <div className="panel-footer"><span>Showing {filtered.length} deployments</span><span className="footer-live"><span/> Auto-refresh enabled</span></div>
          </section>

          <section className="panel health-panel"><div className="panel-heading"><div><div className="panel-title">Service health</div><p>Production environment status</p></div><button className="more-btn" onClick={()=>notify('Service health refreshed')}><MoreHorizontal size={18}/></button></div>
            <div className="health-summary"><div className="health-ring"><div><b>3/4</b><small>Healthy</small></div></div><div className="health-copy"><b>All systems nominal</b><span><i/> 3 services operational</span><span className="warn-copy"><i/> 1 service degraded</span></div></div>
            <div className="service-list">{services.map(s=><div className="service-row" key={s.name}><div className={`service-icon ${s.color}`}><s.icon size={16}/></div><div className="service-info"><b>{s.name}</b><small>{s.sub}</small></div><div className="service-state"><span className={s.status==='Operational'?'operational':'degraded'}>{s.status==='Operational'?'●':'●'} {s.status}</span><small>{s.latency}</small></div></div>)}</div>
            <button className="full-link" onClick={()=>setActive('Infrastructure')}>View infrastructure <ArrowUpRight size={14}/></button>
          </section>
        </div>

        <div className="lower-grid">
          <section className="panel pipeline-panel"><div className="panel-heading"><div><div className="panel-title">Pipeline activity</div><p>Latest CI/CD workflow execution</p></div><span className="workflow-chip"><GitPullRequest size={13}/> GitHub Actions</span></div>
            <div className="pipeline-flow"><div className="pipeline-step done"><div><Check size={16}/></div><b>Checkout</b><small>12 sec</small></div><span className="connector done-line"/><div className="pipeline-step done"><div><Check size={16}/></div><b>Build</b><small>48 sec</small></div><span className="connector done-line"/><div className="pipeline-step done"><div><Check size={16}/></div><b>Test</b><small>31 sec</small></div><span className="connector done-line"/><div className="pipeline-step current"><div><Box size={16}/></div><b>Docker</b><small>In progress</small></div><span className="connector"/><div className="pipeline-step waiting"><div><Rocket size={16}/></div><b>Deploy</b><small>Waiting</small></div></div>
            <div className="pipeline-meta"><span><GitBranch size={13}/> main <span className="meta-divider">·</span> <GitCommitHorizontal size={13}/> a81f2c9</span><span className="running-tag"><span/> RUNNING · 1m 31s</span></div>
          </section>
          <section className="panel alerts-panel"><div className="panel-heading"><div><div className="panel-title">Recent alerts <span className="alert-count">{alerts.length}</span></div><p>Events that need your attention</p></div><button className="text-btn" onClick={()=>{setAlerts([]);notify('Alerts cleared')}}>Clear all</button></div>
            <div className="alerts-list">{alerts.length?alerts.map((a,i)=><div className="alert-row" key={i}><div className={`alert-icon ${a.level}`}>{a.level==='critical'?<AlertTriangle size={15}/>:a.level==='warning'?<AlertTriangle size={15}/>:<Bell size={15}/>}</div><div className="alert-text"><b>{a.title}</b><small>{a.detail}</small><time>{a.time}</time></div></div>):<div className="no-alerts"><CheckCircle2 size={20}/> You're all caught up.</div>}</div>
          </section>
        </div>
        <footer className="page-footer"><span>OPSPULSE <b>v1.0.0</b></span><span><ShieldCheck size={13}/> Secure connection <i/> Demo data · Not connected to live infrastructure</span></footer>
      </div>
    </main>
    {showDeploy&&<div className="modal-backdrop" onClick={()=>setShowDeploy(false)}><div className="deploy-modal" onClick={e=>e.stopPropagation()}><div className="modal-top"><div className="modal-icon"><Rocket size={19}/></div><button className="modal-close" onClick={()=>setShowDeploy(false)}><X size={18}/></button></div><h2>Trigger a deployment</h2><p>Start a new demo deployment to your staging environment.</p><div className="deploy-detail"><span>APPLICATION</span><b>web-frontend</b><span>BRANCH</span><b><GitBranch size={13}/> feature/dashboard-ui</b><span>ENVIRONMENT</span><b><span className="env-badge staging">staging</span></b></div><div className="modal-actions"><button className="outline-btn" onClick={()=>setShowDeploy(false)}>Cancel</button><button className="primary-btn" onClick={triggerDeploy}><Play size={14} fill="currentColor"/> Run pipeline</button></div></div></div>}
    {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>;
}
export default App;
