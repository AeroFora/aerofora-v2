# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AeroFora is an AI-powered business operating system that replaces traditional SMB tools through natural language conversation. It uses a smart AI router architecture with three-tier model system to achieve 92% gross margins.

## Development Setup Commands

```bash
# Initial setup
npx create-vite@latest aerofora --template react-ts
cd aerofora

# Core dependencies
npm install @supabase/supabase-js @supabase/auth-ui-react @supabase/auth-ui-shared
npm install @google/generative-ai @anthropic-ai/sdk stripe @stripe/stripe-js
npm install react-router-dom lucide-react
npm install tailwindcss postcss autoprefixer
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-toast

# Development
npx supabase start
npm run dev

# Test Edge Functions locally
npx supabase functions serve chat --no-verify-jwt
# In another terminal:
curl -X POST http://localhost:54321/functions/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"test","sessionId":"123","organizationId":"456"}'

# Deploy Edge Functions
npx supabase functions deploy chat

# Database operations
npx supabase db reset
npx tsc --noEmit
```

## Architecture

### Smart AI Router (Core Pattern)
```
User Input → Complexity Classifier → Router
  ↓ Simple (70%): Gemini 1.5 Flash ($0.075/1M input, $0.30/1M output)
  ↓ Medium (25%): Claude 3.5 Haiku ($1/1M input, $5/1M output)  
  ↓ Complex (5%): Claude 3.5 Sonnet ($3/1M input, $15/1M output)
  → Response Cache → Token Tracking
```

### Critical Implementation Rules

1. **Organization Isolation**: Every database query MUST include organization_id
```typescript
.eq('organization_id', orgId) // NEVER FORGET
```

2. **Token Management**: Check balance before AI operations, track usage after
3. **Memory Loading**: Always load memories in parallel for performance
4. **API Keys**: ALL keys in Supabase Edge Functions only, never in frontend (migrate to Cloudflare Workers at scale)
5. **Caching**: Check response cache first (40% hit rate target)

### Database Schema

Core tables with Row Level Security:
- `organizations`, `users` - Multi-tenant foundation
- `token_balance`, `token_usage` - Usage tracking
- `working_memory` (24hr), `persistent_memory`, `semantic_memory`, `episodic_memory` - AI memory system
- `response_cache`, `pattern_library` - Performance optimization
- `contacts`, `invoices`, `projects`, `tasks` - Business data

### Project Structure

```
aerofora/
├── src/
│   ├── components/chat/ - ChatInterface, MessageList, ApprovalCard
│   ├── contexts/ - AuthContext, OrganizationContext, ChatContext
│   ├── hooks/ - useMemory, useRealtime, useCache, useTokens
│   └── lib/ - supabase.ts, ai-router.ts, cache.ts
└── supabase/functions/ - chat/, classifier/, cache/ (migrate to Cloudflare at scale)
```

### Mediterranean Design System

Colors: Terracotta (#C99C78), Cream (#F5F3EF), Slate (#7B8B99), Olive (#7A8B61), Brown (#6B5D51)
Typography: Playfair Display (headings), Open Sans (body)

## Performance Targets

- Chat response: <2s
- Memory loading: <500ms
- Model distribution: 70% Gemini Flash, 25% Claude Haiku, 5% Claude Sonnet
- Cache hit rate: >40%
- Cost per customer: <$2/month with Gemini Flash
- Gross margin: 93-95% with optimized model selection

## Development Phases

Current roadmap from docs:
- Phase 0: Foundation & Smart Architecture ✓
- Phase 1: Core AI Brain
- Phase 2: First Business Capability (Invoices)
- Phase 3: Memory Enhancement
- Phase 4: Document Intelligence
- Phase 5: Workflow Capabilities (MVP Launch)
- Phase 6: HITL & Approvals