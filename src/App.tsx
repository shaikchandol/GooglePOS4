import React, { useState } from 'react';
import { 
  BarChart3, 
  Layout, 
  Database, 
  Network, 
  FileText, 
  Box, 
  GitFork, 
  Cpu, 
  Terminal, 
  Download,
  Share2,
  ChevronRight,
  BookOpen,
  Layers,
  Zap,
  ShieldCheck,
  Video
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Mermaid } from './components/Mermaid';
import { cn } from './lib/utils';
import { 
  ARCHITECTURE_DOC, 
  API_CONTRACT_EXAMPLE, 
  FOLDER_STRUCTURE, 
  VISIO_SHAPE_MANIFEST, 
  VISIO_CONNECTOR_MATRIX 
} from './constants';

const TAB_ICONS: Record<string, any> = {
  Overview: BookOpen,
  'High Level': Network,
  'Low Level': Layers,
  'Communication': Share2,
  'Folder Structure': Box,
  'Integrations': Zap,
  'SDLC Prompt': Terminal,
  'Video Lab': Video,
};

export default function App() {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    'Overview', 
    'High Level', 
    'Low Level', 
    'Communication', 
    'Folder Structure', 
    'Integrations', 
    'SDLC Prompt',
    'Video Lab'
  ];

  return (
    <div className="min-h-screen bg-ms-bg text-ms-text-main font-sans flex flex-col">
      {/* Top Header */}
      <header className="h-16 bg-ms-blue text-white flex items-center justify-between px-6 shadow-md z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6" />
            <h1 className="text-lg font-bold tracking-tight">ApexOS Designer</h1>
          </div>
          <div className="flex gap-2">
            <span className="bg-white/20 px-3 py-1 rounded text-[10px] font-bold uppercase">.NET 9 Modular Monolith</span>
            <span className="bg-ms-green px-3 py-1 rounded text-[10px] font-bold uppercase">Cloud Agnostic</span>
          </div>
        </div>
        <div className="text-sm opacity-90 hidden sm:block">
          Blueprint v2.4.0-Stable | Retail POS Core
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-64 bg-ms-card border-r border-ms-border p-4 flex flex-col z-40">
          <div className="flex-1 space-y-1">
            {tabs.map((tab) => {
              const Icon = TAB_ICONS[tab];
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2.5 rounded transition-all duration-150 text-sm font-medium",
                    activeTab === tab 
                      ? "bg-ms-bg text-ms-blue border border-ms-border shadow-sm" 
                      : "text-ms-text-sub hover:bg-ms-header"
                  )}
                >
                  <Icon className={cn("w-4 h-4", activeTab === tab ? "text-ms-blue" : "text-ms-text-sub")} />
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="mt-auto pt-4 border-t border-ms-border">
            <div className="p-3 bg-ms-header rounded border border-ms-border">
               <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-ms-green" />
                  <p className="text-[10px] text-ms-text-sub font-bold uppercase tracking-wider">Session Active</p>
               </div>
               <p className="text-xs font-semibold">Arch: Farid DotNet</p>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-ms-bg p-6 pb-20">
          <div className="max-w-7xl mx-auto space-y-6">
            <header className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-bold text-ms-text-main">
                  {activeTab}
                </h2>
                <p className="text-ms-text-sub mt-1">
                  Architecture Review & Implementation Blueprint for ApexOS Retail POS.
                </p>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-ms-header text-ms-text-main rounded border border-ms-border transition-all text-xs font-semibold shadow-sm">
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-ms-blue hover:opacity-90 text-white rounded shadow-sm transition-all text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Finalize Doc
                </button>
              </div>
            </header>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                {activeTab === 'Overview' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden flex flex-col">
                      <div className="px-6 py-3 border-bottom bg-ms-header border-b border-ms-border flex justify-between items-center">
                        <span className="text-xs font-bold text-ms-blue uppercase tracking-wider">Architecture Summary</span>
                        <FileText className="w-4 h-4 text-ms-text-sub" />
                      </div>
                      <div className="p-8 prose prose-slate max-w-none prose-sm">
                        <ReactMarkdown>{ARCHITECTURE_DOC}</ReactMarkdown>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden flex flex-col border-t-4 border-t-ms-purple">
                        <div className="px-6 py-3 border-bottom bg-ms-header border-b border-ms-border">
                          <span className="text-xs font-bold text-ms-purple uppercase tracking-wider flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" /> PowerPoint Outline
                          </span>
                        </div>
                        <div className="p-6">
                          <ul className="space-y-3">
                            {['Vision & Value Prop', 'Modular Context Mapping', 'Tenancy Strategy', 'Cloud Agnostic Ops'].map((item, i) => (
                              <li key={i} className="flex gap-3 text-sm items-center">
                                <span className="bg-ms-header w-6 h-6 flex items-center justify-center rounded text-[10px] font-bold border border-ms-border text-ms-blue">{i + 1}</span>
                                <span className="text-ms-text-main">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                        <div className="px-6 py-3 border-bottom bg-ms-header border-b border-ms-border">
                          <span className="text-xs font-bold text-ms-text-main uppercase tracking-wider">Nucleus Metrics</span>
                        </div>
                        <div className="p-6 grid grid-cols-2 gap-4">
                          <div className="p-4 bg-ms-bg border border-ms-border rounded">
                            <p className="text-[10px] text-ms-text-sub uppercase font-bold mb-1">Modules</p>
                            <p className="text-xl font-bold text-ms-blue">08</p>
                          </div>
                          <div className="p-4 bg-ms-bg border border-ms-border rounded">
                            <p className="text-[10px] text-ms-text-sub uppercase font-bold mb-1">Tenancy</p>
                            <p className="text-xl font-bold text-ms-green">Isolated</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'High Level' && (
                  <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                    <div className="px-6 py-3 bg-ms-header border-b border-ms-border">
                      <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider">System Landscape Design</h3>
                    </div>
                    <div className="p-1">
                      <Mermaid 
                        id="high-level"
                        chart={`
graph TD
    subgraph Client_Layers
        Web[Admin Dashboard]
        Mobile[Mobile POS App]
    end

    subgraph Infrastructure
        LB[Load Balancer / Nginx]
        AGW[API Gateway / Proxy]
    end

    subgraph APEXOS_MODULAR_MONOLITH
        direction TB
        Identity[Identity & Tenant Mgmt]
        Sales[Sales & Checkout]
        Catalog[Catalog & Pricing]
        Inventory[Inventory & Logistics]
        Reporting[Real-time Analytics]
    end

    subgraph Storage
        DB[(PostgreSQL Multi-tenant)]
        Cache[(Redis Cache)]
        Bus([Message Broker / MassTransit])
    end

    Web --> AGW
    Mobile --> AGW
    AGW --> LB
    LB --> Identity
    LB --> Sales
    LB --> Catalog
    LB --> Inventory
    
    Sales --> DB
    Sales --> Bus
    Inventory --> DB
    Bus --> Inventory
    Reporting --> DB
    
    style APEXOS_MODULAR_MONOLITH fill:#005A9E,color:#fff,stroke-width:2px;
    style Client_Layers fill:#FAF9F8,stroke:#EDEBE9;
    style Storage fill:#FAF9F8,stroke:#EDEBE9;
                        `}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'Low Level' && (
                  <div className="grid grid-cols-1 gap-6">
                    <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                      <div className="px-6 py-3 bg-ms-header border-b border-ms-border">
                        <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider">Internal Module Architecture</h3>
                      </div>
                      <div className="p-1">
                        <Mermaid 
                          id="low-level"
                          chart={`
graph LR
    API[Controller / Minimal API] --> Application
    subgraph Application_Layer
        Handlers[MediatR Handlers]
        Validators[FluentValidators]
    end
    subgraph Domain_Layer
        Entities[Domain Entities]
        Events[Domain Events]
    end
    subgraph Infrastructure_Layer
        EF[EF Core Context]
        Repo[Repositories]
    end

    Application --> Domain
    Application --> Infrastructure
    Infrastructure --> DB[(PostgreSQL)]
    
    style Application_Layer fill:#F3F2F1,stroke:#005A9E;
    style Domain_Layer fill:#F3F2F1,stroke:#107C10;
    style Infrastructure_Layer fill:#F3F2F1,stroke:#5C2D91;
                          `}
                        />
                      </div>
                    </div>
                    
                    <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                      <div className="px-6 py-3 bg-ms-header border-b border-ms-border">
                        <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider">Sequence: Order Checkout Workflow</h3>
                      </div>
                      <div className="p-1">
                        <Mermaid 
                          id="sequence"
                          chart={`
sequenceDiagram
    participant C as Customer/Client
    participant SA as Sales API
    participant SH as Sales Handler
    participant IH as Inv Handler
    participant DB as Database

    C->>SA: Post /api/sales/checkout
    SA->>SH: Send CheckoutCommand (MediatR)
    SH->>DB: Check Product Existence
    SH->>IH: Notify Stock Reservation (In-Proc)
    IH-->>SH: Stock Reserved
    SH->>DB: Save Order & Update Stock
    SH-->>C: Order Success (201 Created)
                          `}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'Communication' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                      <div className="px-6 py-3 bg-ms-header border-b border-ms-border">
                        <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider">In-Process Communication</h3>
                      </div>
                      <div className="p-8 pb-4">
                        <p className="text-sm text-ms-text-sub mb-6 italic">Mechanism: MediatR & Domain Events (Shared Memory)</p>
                        <Mermaid 
                          id="comm-inproc"
                          chart={`
graph LR
    M1[Module: Sales] -- "IMediator.Send()" --> M2[Module: Inventory]
    M1 -- "IDomainEvent" --> EventBus[In-Memory Bus]
    EventBus --> Handler[Notification Handler]
    
    style M1 fill:#fff,stroke:#005A9E,stroke-width:2px;
    style M2 fill:#fff,stroke:#005A9E,stroke-width:2px;
                          `}
                        />
                      </div>
                    </div>
                    <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                      <div className="px-6 py-3 bg-ms-header border-b border-ms-border">
                        <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider">Out-Process Communication</h3>
                      </div>
                      <div className="p-8 pb-4">
                         <p className="text-sm text-ms-text-sub mb-6 italic">Mechanism: MassTransit (Message Broker Abstraction)</p>
                        <Mermaid 
                          id="comm-outproc"
                          chart={`
graph LR
    S1[Service Unit 1] -- "Publish OrderCreated" --> Broker((RabbitMQ))
    Broker -- "Consume" --> S2[Service Unit 2]
    Broker -- "Consume" --> S3[Analytics Engine]
    
    style Broker fill:#107C10,color:#fff;
                        `}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'Folder Structure' && (
                  <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                    <div className="px-6 py-3 bg-ms-header border-b border-ms-border flex justify-between items-center">
                      <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider">Project Skeleton (.NET)</h3>
                      <button className="text-ms-blue hover:underline text-[10px] font-bold uppercase">Copy Path</button>
                    </div>
                    <div className="p-6 bg-[#FAF9F8] font-mono text-[13px] text-ms-blue leading-relaxed">
                      {FOLDER_STRUCTURE.split('\n').map((line, i) => (
                        <div key={i} className="flex gap-4 border-l border-ms-border ml-1 pl-4 hover:bg-ms-bg transition-colors">
                           <span className="text-ms-text-sub opacity-50 w-4">{i + 1}</span>
                           <span className={cn(line.includes('.') ? "text-ms-text-main" : "font-bold text-ms-blue")}>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'Integrations' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                        <div className="px-6 py-3 bg-ms-header border-b border-ms-border">
                          <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider flex items-center gap-2">
                             <Layout className="w-4 h-4" /> Visio Shape Manifest
                          </h3>
                        </div>
                        <div className="p-4 bg-ms-bg m-4 rounded border border-ms-border">
                          <pre className="text-[11px] text-ms-text-sub font-mono leading-tight whitespace-pre-wrap">
                            {VISIO_SHAPE_MANIFEST}
                          </pre>
                        </div>
                      </div>
                      <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                        <div className="px-6 py-3 bg-ms-header border-b border-ms-border border-l-4 border-l-ms-blue">
                          <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider flex items-center gap-2">
                             <GitFork className="w-4 h-4" /> Visio Connector Matrix
                          </h3>
                        </div>
                        <div className="p-4 bg-ms-bg m-4 rounded border border-ms-border">
                          <pre className="text-[11px] text-ms-text-sub font-mono leading-tight whitespace-pre-wrap">
                            {VISIO_CONNECTOR_MATRIX}
                          </pre>
                        </div>
                      </div>
                    </div>
                    <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                       <div className="px-6 py-3 bg-ms-header border-b border-ms-border">
                         <h3 className="text-sm font-bold text-ms-blue uppercase tracking-wider">Module API Contract (JSON)</h3>
                       </div>
                       <div className="p-6 bg-ms-bg m-6 rounded border border-ms-border">
                         <pre className="font-mono text-[13px] text-ms-text-main">
                          {API_CONTRACT_EXAMPLE}
                        </pre>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'SDLC Prompt' && (
                  <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden">
                    <div className="px-6 py-3 bg-ms-blue text-white">
                      <h3 className="text-sm font-bold uppercase tracking-wider">SDLC Prompt Tools</h3>
                    </div>
                    <div className="p-8 space-y-4">
                       <div className="p-6 bg-ms-header border border-ms-border rounded hover:border-ms-blue transition-all cursor-default group">
                          <p className="text-[10px] font-bold text-ms-blue uppercase mb-2 tracking-widest">Stage 1: Domain Discovery</p>
                          <p className="text-sm text-ms-text-main group-hover:text-ms-blue">"Extract retail bounded contexts for ApexOS and suggest 5 core modules with DDD patterns."</p>
                       </div>
                       <div className="p-6 bg-ms-header border border-ms-border rounded hover:border-ms-blue transition-all cursor-default group">
                          <p className="text-[10px] font-bold text-ms-blue uppercase mb-2 tracking-widest">Stage 2: Technical Definition</p>
                          <p className="text-sm text-ms-text-main group-hover:text-ms-blue">"Draft a MediatR command for the Sales module with property-based testing requirements."</p>
                       </div>
                       <div className="p-6 bg-ms-header border border-ms-border rounded hover:border-ms-blue transition-all cursor-default group">
                          <p className="text-[10px] font-bold text-ms-blue uppercase mb-2 tracking-widest">Stage 3: Cloud Ready Scaffolding</p>
                          <p className="text-sm text-ms-text-main group-hover:text-ms-blue">"Initialize a .NET 9 Web API host using the Modular Monolith structure and EF Core Tenancy."</p>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'Video Lab' && (
                  <div className="max-w-4xl mx-auto py-12">
                    <div className="bg-ms-card border border-ms-border rounded shadow-sm overflow-hidden text-center p-12">
                       <div className="mx-auto w-20 h-20 bg-ms-header border border-ms-border rounded flex items-center justify-center mb-8 shadow-inner">
                          <Video className="w-10 h-10 text-ms-blue" />
                       </div>
                       <h3 className="text-2xl font-bold text-ms-text-main mb-2">Veo Architecture Walkthrough</h3>
                       <p className="text-ms-text-sub max-w-lg mx-auto mb-10">Animate your design blueprints into 16:9 4K walkthroughs using Veo 3.1. Visualize the modular flow before writing a single line of code.</p>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                         <div className="p-10 border-2 border-dashed border-ms-border rounded bg-ms-header hover:bg-white hover:border-ms-blue transition-all cursor-pointer">
                            <Share2 className="w-10 h-10 text-ms-text-sub mb-4 mx-auto" />
                            <p className="font-bold text-sm">Upload Design Mockup</p>
                         </div>
                         <div className="p-10 bg-ms-bg border border-ms-border rounded text-left">
                            <h4 className="text-[10px] font-bold uppercase text-ms-text-sub mb-4 tracking-widest">Config</h4>
                            <div className="space-y-4">
                               <div className="flex items-center justify-between border-b border-ms-border pb-2">
                                  <span className="text-xs text-ms-text-main">Aspect Ratio</span>
                                  <span className="text-xs font-bold text-ms-blue">16:9</span>
                               </div>
                               <div className="flex items-center justify-between">
                                  <span className="text-xs text-ms-text-main">Engine</span>
                                  <span className="text-xs font-bold text-ms-purple">Veo-3.1-Fast</span>
                               </div>
                            </div>
                         </div>
                       </div>
                       
                       <button className="px-8 py-3 bg-ms-blue text-white rounded font-bold shadow-md hover:opacity-90 transition-all flex items-center justify-center gap-2 mx-auto">
                          Generate AI Preview <ChevronRight className="w-4 h-4" />
                       </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Footer Metrics Bar */}
      <footer className="h-10 bg-white border-t border-ms-border fixed bottom-0 left-0 right-0 z-[60] flex items-center px-6 gap-8 overflow-hidden whitespace-nowrap">
        <div className="flex items-center gap-2 text-[10px] font-bold text-ms-text-sub uppercase tracking-wider">
           <div className="w-2 h-2 rounded-full bg-ms-green" />
           Architecture: Modular Monolith (Clean)
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-ms-text-sub uppercase tracking-wider">
           <div className="w-2 h-2 rounded-full bg-ms-blue" />
           Data Strategy: Persistence Ignorant
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-ms-text-sub uppercase tracking-wider">
           <div className="w-2 h-2 rounded-full bg-ms-purple" />
           Communication: Event-Driven (Internal)
        </div>
        <div className="ml-auto flex items-center gap-4">
           <span className="text-[9px] text-ms-text-sub font-mono opacity-50">768.1024. BluePrint_Engine.v2</span>
        </div>
      </footer>
    </div>
  );
}
