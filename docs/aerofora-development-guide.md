# AeroFora Complete Development Guide

## Project Overview

AeroFora is an AI-powered business operating system that replaces traditional SMB tools through natural language conversation. Instead of juggling QuickBooks, HubSpot, Monday.com, and dozens of other tools, users simply chat with an intelligent AI assistant that handles everything.

**Core Philosophy**: Build a single platform that reduces complexity - no external integrations, no API keys, everything native.

## Target Market & User Persona

### Primary Users (Industry Agnostic)
- Photographers
- Real estate agents
- Consultants
- Personal trainers
- Therapists/counselors
- Travel agents
- Event planners
- Freelancers
- 1099 contractors
- Any service-based SMB

### User Pain Points We Solve
- Spending 36% of time on admin tasks
- Managing 10+ disconnected tools
- Paying $1,000-3,500/month for software
- Lost context between systems
- No specialized expertise for decisions
- Manual data entry between tools

## Core Product Vision

### What We're Building
ONE intelligent AI assistant with native business capabilities:
- **NOT** another integration layer
- **NOT** multiple complex agents
- **NOT** gatekeeping features or users
- **YES** Single platform with everything built-in
- **YES** Natural language interface to native tools
- **YES** AI that learns and remembers
- **YES** Transparent token-based usage

### Guiding Principles
1. **Simplicity**: Easy enough for anyone to start a business
2. **Elegance**: Mediterranean villa aesthetic - calming, not stressful
3. **Transparency**: Build trust through clear usage tracking
4. **No Gatekeeping**: Unlimited users, all features available
5. **Fair Usage**: Pay only for what you consume

## Development Roadmap

### Phase 0: Foundation & Smart Architecture ✓
- Authentication with organization context
- Core database schema with caching tables
- Cloudflare Workers setup (cheaper than Edge Functions)
- Llama 3 deployment on Modal.com
- Complexity classifier implementation
- Response cache system
- Mediterranean design system
- Basic chat interface
- Stripe billing (2 tiers)

**Milestone**: Optimized Infrastructure Complete (92% margin ready)

### Phase 1: Core AI Brain
- Chat-to-Edge-Function flow
- OpenAI integration with function calling
- Working memory (session-based)
- Persistent memory for facts
- Memory loading pipeline
- Contextual response generation

**Milestone**: Intelligent Conversation Launch

### Phase 2: First Business Capability
- Invoice creation system
- PDF generation
- Email sending via Resend
- Invoice tracking
- Simple invoice list view
- Basic client storage

**Milestone**: First Customer Value Delivery (can charge money)

### Phase 3: Memory Enhancement
- Semantic memory with patterns
- Episodic memory
- Vector embeddings
- Memory consolidation
- Decay/reinforcement algorithms
- Intelligent retrieval

**Milestone**: Learning AI Launch

### Phase 4: Document Intelligence
- Document upload
- Text extraction
- Document chunking
- Vector embeddings
- Hybrid search
- Document-aware responses

**Milestone**: Knowledge-Powered Assistant

### Phase 5: Workflow Capabilities
- Project/task management
- Email templates
- Scheduling
- Expense tracking
- Basic reporting
- Simple dashboards

**Milestone**: MVP Product Launch 🚀

### Phase 6: HITL & Approvals
- Approval request system
- Real-time approval UI
- Multi-device flow
- Rules engine
- Escalation patterns
- Approval analytics

**Milestone**: Enterprise-Ready Features

### Phase 7-10: Scale & Growth
- Industry templates
- Advanced AI capabilities
- Platform maturity
- Acquisition readiness

## Technical Architecture

### Core Stack
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Supabase (PostgreSQL 15 + pgvector + Edge Functions)
- **AI/ML**: Smart Router (Gemini 1.5 Flash, Claude 3.5 Haiku, Claude 3.5 Sonnet)
- **Edge Computing**: Supabase Edge Functions (included in your plan) → Cloudflare Workers later (at scale)
- **Email**: Resend (bulk rates)
- **Payments**: Stripe
- **Deployment**: Vercel/Netlify (frontend) + Supabase (backend)

### Smart AI Architecture Pattern
```
User Message → Chat Interface → Complexity Classifier → Smart Router
                                           ↓
                    Simple (70%)     Medium (25%)     Complex (5%)
                         ↓               ↓                ↓
                 Gemini 1.5 Flash  Claude 3.5 Haiku  Claude 3.5 Sonnet
                ($0.075/1M input)    ($1/1M input)     ($3/1M input)
                         ↓               ↓                ↓
                    Response Cache → Final Response → Database
```

Everything happens in YOUR system with intelligent cost optimization.

### Database Schema (Simplified + Caching)
```
users
organizations
contacts
projects
tasks
invoices
payments
documents
communications
templates

Plus 4 memory tables:
- working_memory (current session)
- persistent_memory (facts)
- semantic_memory (patterns)
- episodic_memory (past events)

Plus optimization tables:
- response_cache (cached AI responses)
- pattern_library (common patterns)
- token_usage (tracking)
- token_balance (billing)
```

### Memory System Architecture

#### Four Types of Memory
1. **Working Memory**: Current conversation context (fast, <50ms)
2. **Persistent Memory**: Business facts and preferences (fast, <50ms)
3. **Semantic Memory**: Learned patterns (moderate, ~100ms)
4. **Episodic Memory**: Past similar situations (moderate, ~100ms)

#### Document RAG System
- Hybrid search: vector similarity + keyword matching
- Smart chunking with overlap
- Metadata filtering
- Re-ranking based on relevance and recency

### HITL Approval Pattern
- In-chat approval cards
- Real-time updates via Supabase Realtime
- Multi-device sync
- Graceful escalation
- No context switching

## Key Features by Phase

### MVP Features (Phases 0-5)
1. Conversational AI interface
2. Invoice creation and sending
3. Client management
4. Email sending
5. Document templates
6. Basic scheduling
7. Simple analytics
8. Memory and learning
9. **Real-time token tracking dashboard**
10. **Transparent usage breakdown**

### Token Transparency Features
- Live token counter in header
- Usage breakdown by operation type
- Daily/weekly/monthly usage graphs
- Team member attribution (not limiting)
- One-click token purchase
- Usage alerts and forecasting
- Complete usage history

### Post-MVP Features (Phases 6-10)
1. HITL approvals
2. Team collaboration
3. Advanced analytics
4. Industry templates
5. Mobile app
6. API access

## Pricing Strategy

### Token-Based Transparency (No Gatekeeping!)

**Starter - $29/month**
- 500,000 tokens included
- Unlimited users in organization
- Unlimited operations
- All features included
- Email support
- Pay-as-you-go for additional tokens

**Professional - $79/month**
- 2,000,000 tokens included
- Unlimited users in organization
- Unlimited operations
- All features included
- Priority support
- Custom branding on documents
- Lower rate for additional tokens

**Token Top-Ups (Available for Both Tiers)**
- $10 = 250,000 additional tokens
- Transparent usage tracking
- Real-time usage dashboard
- Automatic top-up options

## Critical Implementation Notes

### Smart Routing is Core (Not Optional)
- Configure Gemini API from Day 1
- Implement caching before launch (use Supabase tables initially)
- Classify complexity for every query
- Track model usage to optimize routing
- Target 70% Gemini Flash, 25% Claude Haiku, 5% Claude Sonnet
- Works the same in Supabase or Cloudflare

### Why Start with Supabase Edge Functions
- Already included in your Supabase plan (no extra cost)
- Faster time to market (one platform)
- Built-in database access
- 60 second timeout (generous for development)
- TypeScript native with Deno

### When to Migrate to Cloudflare Workers (500+ customers)
- 10x cheaper at scale
- 50ms global response time
- Built-in caching (Cache API)
- WebSocket support
- KV storage for patterns
- Code ports easily (both are JavaScript/TypeScript)

### When to Use Each Model
**Gemini 1.5 Flash (Ultra-low cost - 70% of queries):**
- Invoice/quote creation
- Email templates
- Scheduling
- Status queries
- Basic math
- Document templates
- Simple data extraction

**Claude 3.5 Haiku (Moderate cost - 25%):**
- Document analysis
- Complex emails
- Multi-step workflows
- Report generation
- Pattern recognition
- Business logic processing

**Claude 3.5 Sonnet (Premium - 5% only):**
- Strategic advice
- Creative content
- Complex reasoning
- Financial modeling
- Critical decision support
- Never for simple tasks!

### Caching Strategy
- Cache all Gemini Flash responses for common queries
- Cache common patterns (invoice formats)
- Cache user preferences ("the usual")
- Semantic similarity threshold: 0.92
- TTL: 7 days for patterns, 30 days for templates
- Aggressive caching since Gemini is so cost-effective

### Security Requirements
- ALL API keys in Cloudflare Workers only
- Every query includes organization_id
- Row Level Security on all tables
- HITL for operations >$1000
- Model selection hidden from user

### Performance Targets
- Chat response: <2s
- Memory loading: <500ms total
- Document search: <1s
- Approval updates: real-time

## Development Approach

### Start Simple, Grow Smart
1. Build one feature completely
2. Test with real users
3. Learn what they actually need
4. Only then add complexity

### Feature Priority Framework
- Does it reduce admin time?
- Can users do it through chat?
- Does it replace an existing tool?
- Can we support it as a solo founder?

If not 4/4, don't build it yet.

## Success Metrics

### Technical Success
- System responds intelligently
- Memories persist and work
- Documents are searchable
- Approvals work in real-time

### Business Success
- First paying customer
- 90% monthly retention
- Users replace at least one tool
- Positive cash flow

### Exit Success
- Clean architecture
- Documented IP
- Scalable infrastructure
- Acquisition interest

## Common Pitfalls to Avoid

1. **Don't build integrations** - Build native features
2. **Don't add complexity** - Every feature through chat
3. **Don't customize per client** - Build for all or none
4. **Don't skip memory** - It's your competitive moat
5. **Don't forget the user** - Weekly customer interviews

## Claude Code Instructions

When developing:
1. Always check organization_id in queries
2. Use Edge Functions for all API operations
3. Keep UI simple - chat is primary interface
4. Test memory persistence after each session
5. Ensure real-time updates work
6. Follow Mediterranean design system
7. Keep responses under 2 seconds

## Next Development Steps

1. Complete authentication with organization context
2. Build basic chat interface
3. Create first Edge Function for chat processing
4. Implement working memory
5. Add invoice creation capability
6. Test with 5 real users
7. Iterate based on feedback

Remember: You're building a business operating system disguised as a chat interface. Keep it simple, make it smart, solve real problems.