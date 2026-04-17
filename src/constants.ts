export const ARCHITECTURE_DOC = `
# ApexOS: Cloud-Agnostic Modular Monolith for Retail POS

## 1. Executive Summary
ApexOS is a high-performance, multi-tenant retail POS system designed as a **Modular Monolith**. This architecture balances the operational simplicity of a monolith with the logical separation/scalability of microservices, ensuring a cloud-agnostic footprint.

## 2. Business Architecture
- **Multi-Tenancy**: Isolated environments for different retail merchants.
- **Core Domains**:
    - **Catalog**: Product management, categories, and attributes.
    - **Inventory**: Stock tracking, multi-location support, and adjustments.
    - **Sales**: Transaction processing, discount engines, and payments.
    - **Customers**: Loyalty programs and purchase history.
    - **Reporting**: Real-time sales analytics and inventory trends.

## 3. Technology Architecture
- **Runtime**: .NET 9 (LTS)
- **Frameworks**:
    - **ASP.NET Core Web API**: Main entry point.
    - **EF Core**: Data access layer with tenancy filters.
    - **MediatR**: In-process messaging for decoupled module communication.
    - **MassTransit**: Event-bus abstraction for asynchronous out-of-process messaging.
- **Persistence**: 
    - **Primary**: PostgreSQL (Schema-per-tenant or Shared-schema).
    - **Cache**: Redis for distributed caching and session management.
- **Observability**: OpenTelemetry, Seq/ELK, and Application Insights.

## 4. Logical Architecture (Modular Principles)
Each module follows **Clean Architecture**:
- **Domain**: Core entities, value objects, and domain logic.
- **Application**: Use cases, MediatR handlers, and DTOs.
- **Infrastructure**: Data access, external service integrations.
- **API**: Controllers or Minimal API endpoints.

## 5. System Design (Multi-Tenancy)
- **Tenant Identification**: Header-based (\`X-Tenant-Id\`) or Subdomain-based.
- **Data Isolation**: 
    - **Approach**: Row-level security (Discriminator column \`TenantId\`) with Global Query Filters in EF Core.
- **Configuration**: Tenant-specific feature flags and theme settings stored in the Identity module.
`;

export const API_CONTRACT_EXAMPLE = `
{
  "SalesModule": {
    "POST /api/sales/checkout": {
      "request": {
        "customerId": "uuid",
        "items": [{ "productId": "uuid", "quantity": "int" }],
        "paymentMethod": "enum(Cash, Card, Crypto)"
      },
      "response": {
        "orderId": "uuid",
        "total": "decimal",
        "status": "string"
      }
    }
  }
}
`;

export const FOLDER_STRUCTURE = `
ApexOS.sln
├── src
│   ├── BuildingBlocks
│   │   ├── ApexOS.Shared.Kernel (Core interfaces, Base classes)
│   │   ├── ApexOS.Infrastructure.Common (DB Contexts, Caching)
│   ├── Modules
│   │   ├── Catalog
│   │   │   ├── ApexOS.Modules.Catalog.Domain
│   │   │   ├── ApexOS.Modules.Catalog.Application
│   │   │   ├── ApexOS.Modules.Catalog.Infrastructure
│   │   │   ├── ApexOS.Modules.Catalog.Api
│   │   ├── Inventory
│   │   │   ├── ... (same structure)
│   │   ├── Sales
│   │   │   ├── ... (same structure)
│   ├── Bootstrapper
│   │   ├── ApexOS.Api (The Host Application)
├── tests
│   ├── ApexOS.IntegrationTests
│   ├── Modules.Catalog.Tests
`;

export const VISIO_SHAPE_MANIFEST = `
ID,Name,Type,Description,Module
SH-001,Load Balancer,Network,NGINX/Cloud LB,Infrastructure
SH-002,API Gateway,Service,Entry point for mobile/web,Infrastructure
SH-003,Sales Module,Component,Logical Unit for Sales,Modular Monolith
SH-004,Inventory Module,Component,Logical Unit for Inventory,Modular Monolith
SH-005,Identity Module,Component,Auth and Tenancy,Modular Monolith
SH-006,PostgreSQL,Database,Multi-tenant persistence,Data
SH-007,RabbitMQ,Message Broker,Out-of-process events,Infrastructure
`;

export const VISIO_CONNECTOR_MATRIX = `
SourceID,TargetID,Type,Description,Protocol
SH-002,SH-003,In-Process,Request Routing,Method Call
SH-002,SH-004,In-Process,Request Routing,Method Call
SH-003,SH-004,In-Process,Check Stock,MediatR
SH-003,SH-007,Out-Process,Order Created Event,MassTransit/AMQP
SH-007,SH-004,Out-Process,Deduct Stock,MassTransit/AMQP
SH-003,SH-006,SQL,JDBC/ODBC,PostgreSQL
`;
