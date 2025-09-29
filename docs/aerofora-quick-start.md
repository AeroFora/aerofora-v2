# AeroFora Quick Start Guide for Claude Code

## Starting Fresh - Complete Setup with Smart Architecture

### Step 1: Project Initialization

```bash
# Create new project
npx create-vite@latest aerofora --template react-ts
cd aerofora

# Install core dependencies
npm install @supabase/supabase-js @supabase/auth-ui-react @supabase/auth-ui-shared
npm install @google/generative-ai @anthropic-ai/sdk stripe @stripe/stripe-js
npm install react-router-dom lucide-react
npm install tailwindcss postcss autoprefixer
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-toast

# Development dependencies
npm install -D @types/node prettier eslint typescript
```

### Step 2: Project Structure to Create

```
aerofora/
├── src/
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatInterface.tsx
│   │   │   ├── MessageList.tsx
│   │   │   ├── MessageInput.tsx
│   │   │   └── ApprovalCard.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── TokenDisplay.tsx
│   │   └── ui/          (shadcn components)
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   ├── OrganizationContext.tsx
│   │   └── ChatContext.tsx
│   ├── hooks/
│   │   ├── useMemory.ts
│   │   ├── useRealtime.ts
│   │   ├── useCache.ts
│   │   └── useTokens.ts
│   ├── lib/
│   │   ├── supabase.ts
│   │   ├── ai-router.ts    // Smart routing logic
│   │   ├── cache.ts         // Response caching
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   └── styles/
│       └── globals.css
├── supabase/
│   └── functions/
│       ├── chat/
│       │   └── index.ts    // Main chat handler
│       ├── classifier/
│       │   └── index.ts    // Complexity classifier
│       └── cache/
│           └── index.ts    // Cache handler
└── .env.local
```

### Step 3: Environment Variables

Create `.env.local`:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# For Supabase Edge Functions (set in Supabase dashboard)
GOOGLE_AI_API_KEY=your_gemini_api_key
ANTHROPIC_API_KEY=your_anthropic_key
RESEND_API_KEY=your_resend_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### Step 4: Tailwind Configuration

```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        terracotta: '#C99C78',
        cream: '#F5F3EF',
        slate: '#7B8B99',
        olive: '#7A8B61',
        warmBrown: '#6B5D51',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

## Database Schema to Create

### SQL Migrations Order

1. **Enable Extensions**
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
```

2. **Core Tables First**
```sql
-- Organizations (companies)
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  settings JSONB DEFAULT '{}'::JSONB
);

-- Users (with org relationship)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  organization_id UUID REFERENCES organizations(id),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'owner',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

3. **Business Tables**
```sql
-- Contacts (clients)
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  metadata JSONB DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Invoices
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id),
  contact_id UUID REFERENCES contacts(id),
  invoice_number TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'draft',
  due_date DATE,
  sent_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  items JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Token Tracking (CRITICAL FOR BILLING)
CREATE TABLE token_usage (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id),
  user_id UUID REFERENCES users(id),
  tokens_used INTEGER NOT NULL,
  operation_type TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE token_balance (
  organization_id UUID PRIMARY KEY REFERENCES organizations(id),
  total_purchased INTEGER DEFAULT 500000, -- Starter tier default
  total_used INTEGER DEFAULT 0,
  current_balance INTEGER GENERATED ALWAYS AS (total_purchased - total_used) STORED,
  tier TEXT DEFAULT 'starter',
  last_reset TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast token queries
CREATE INDEX idx_token_usage_org_date ON token_usage(organization_id, created_at DESC);
```

4. **Memory Tables**
```sql
-- Working Memory (current session)
CREATE TABLE working_memory (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL,
  organization_id UUID NOT NULL REFERENCES organizations(id),
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ DEFAULT NOW() + INTERVAL '24 hours'
);

-- Persistent Memory (facts)
CREATE TABLE persistent_memory (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id),
  fact TEXT NOT NULL,
  category TEXT,
  importance FLOAT DEFAULT 0.5,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_working_memory_session ON working_memory(session_id);
CREATE INDEX idx_persistent_memory_org ON persistent_memory(organization_id);
```

5. **Row Level Security**
```sql
-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can access own org" ON organizations
  FOR ALL USING (id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));

CREATE POLICY "Users can access own contacts" ON contacts
  FOR ALL USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));
```

## Critical Implementation Order

### Phase 0: Foundation (Do First!)
1. Set up authentication with Supabase Auth
2. Create organization context
3. Implement RLS policies
4. Test org isolation thoroughly

### Phase 1: Basic Chat
1. Create chat interface component
2. Set up Edge Function for message handling
3. Connect to OpenAI
4. Implement working memory
5. Test conversation flow

### Phase 2: First Business Feature
1. Create invoice data model
2. Build invoice creation Edge Function
3. Add PDF generation
4. Implement email sending
5. Create simple invoice list view

### Phase 3: Memory System
1. Implement persistent memory
2. Add memory loading to chat
3. Create memory update logic
4. Test memory persistence

## Smart Router Implementation

Create `supabase/functions/chat/index.ts`:

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { GoogleGenerativeAI } from 'https://esm.sh/@google/generative-ai@0.1.0'
import Anthropic from 'https://esm.sh/@anthropic-ai/sdk@0.20.0'

serve(async (req) => {
  const { message, sessionId, organizationId, userId } = await req.json()
  
  // Initialize AI clients
  const gemini = new GoogleGenerativeAI(Deno.env.get('GOOGLE_AI_API_KEY')!)
  const anthropic = new Anthropic({ apiKey: Deno.env.get('ANTHROPIC_API_KEY')! })
    
    // CHECK TOKEN BALANCE FIRST
    const balance = await getTokenBalance(organizationId);
    if (balance.current_balance <= 0) {
      return Response.json({ 
        error: 'Insufficient tokens', 
        showTopUp: true 
      }, { status: 402 });
    }
    
    // CHECK CACHE FIRST (40% hit rate target)
    const cached = await checkResponseCache(message, organizationId);
    if (cached) {
      await trackTokenUsage(organizationId, userId, 0, 'cached');
      return Response.json({ 
        response: cached.response,
        tokensUsed: 0,
        source: 'cache'
      });
    }
    
    // CLASSIFY COMPLEXITY
    const complexity = await classifyComplexity(message);
    
    // ROUTE TO APPROPRIATE MODEL
    let response, tokensUsed;
    
    switch(complexity) {
      case 'simple': // 70% of queries
        const model = gemini.getGenerativeModel({ model: 'gemini-1.5-flash' })
        const result = await model.generateContent(message)
        response = result.response.text()
        tokensUsed = estimateTokens(message + response) // Gemini uses characters
        break;
        
      case 'medium': // 25% of queries
        response = await anthropic.messages.create({
          model: 'claude-3-5-haiku-20241022',
          messages: [{ role: 'user', content: message }],
          max_tokens: 1000
        })
        tokensUsed = response.usage.input_tokens + response.usage.output_tokens
        break;
        
      case 'complex': // 5% of queries
        response = await anthropic.messages.create({
          model: 'claude-3-5-sonnet-20241022',
          messages: [{ role: 'user', content: message }],
          max_tokens: 2000
        })
        tokensUsed = response.usage.input_tokens + response.usage.output_tokens
        break;
    }
    
    // CACHE SUCCESSFUL RESPONSE
    await cacheResponse(message, response, organizationId);
    
    // TRACK TOKEN USAGE
    await trackTokenUsage(organizationId, userId, tokensUsed, complexity);
    
    // UPDATE BALANCE
    await updateTokenBalance(organizationId, tokensUsed);
    
    return new Response(
      JSON.stringify({ 
        response,
        tokensUsed,
        remainingBalance: balance.current_balance - tokensUsed,
        model: complexity
      }),
      { headers: { 'Content-Type': 'application/json' } }
    )
})

// Complexity classifier (runs in <50ms)
async function classifyComplexity(message: string): Promise<string> {
  // Check for simple patterns first
  const simplePatterns = [
    /create invoice/i,
    /send email/i,
    /schedule/i,
    /add client/i,
    /show revenue/i,
    /list tasks/i
  ];
  
  if (simplePatterns.some(p => p.test(message))) {
    return 'simple';
  }
  
  // Check for complex indicators
  const complexIndicators = [
    /analyze/i,
    /strategy/i,
    /recommend/i,
    /compare.*options/i,
    /detailed report/i
  ];
  
  if (complexIndicators.some(p => p.test(message))) {
    return 'complex';
  }
  
  // Default to medium
  return 'medium';
}

// Estimate tokens for Gemini (uses character count)
function estimateTokens(text: string): number {
  // Rough estimate: 1 token ≈ 4 characters
  return Math.ceil(text.length / 4)
}
```

## Gemini API Configuration

```typescript
// Initialize Gemini for simple queries (70% of traffic)
const gemini = new GoogleGenerativeAI(Deno.env.get('GOOGLE_AI_API_KEY')!)
const model = gemini.getGenerativeModel({ 
  model: 'gemini-1.5-flash',
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 1024,
  }
})

// Use for simple operations
const result = await model.generateContent(prompt)
const response = result.response.text()
```

### Deploy Supabase Edge Functions:
```bash
# Create new function
npx supabase functions new chat

# Test locally
npx supabase functions serve chat --no-verify-jwt

# Deploy to production
npx supabase functions deploy chat

# Set environment variables in Supabase dashboard
# Go to Settings > Edge Functions > Your Function > Environment Variables
```

### Token Tracking Pattern
```typescript
// Always track after AI operations
const trackTokens = async (tokens: number, operation: string) => {
  await supabase.from('token_usage').insert({
    organization_id: orgId,
    user_id: userId,
    tokens_used: tokens,
    operation_type: operation,
    created_at: new Date()
  })
  
  // Update UI immediately (optimistic)
  setRemainingTokens(prev => prev - tokens)
}
```

### Token Display Component
```typescript
// Real-time token display in header
function TokenDisplay() {
  const { orgId } = useOrganization()
  const [balance, setBalance] = useState(null)
  
  // Subscribe to real-time updates
  useEffect(() => {
    const channel = supabase
      .channel('token-updates')
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public', 
        table: 'token_balance',
        filter: `organization_id=eq.${orgId}`
      }, payload => {
        setBalance(payload.new)
      })
      .subscribe()
      
    return () => channel.unsubscribe()
  }, [orgId])
  
  const percentUsed = (balance?.total_used / balance?.total_purchased) * 100
  const color = percentUsed > 90 ? 'red' : percentUsed > 70 ? 'yellow' : 'green'
  
  return (
    <div className={`token-bar ${color}`}>
      <span>{balance?.current_balance?.toLocaleString()} tokens remaining</span>
      <button onClick={openTopUp}>Add tokens</button>
    </div>
  )
}
```

### Memory Loading Pattern
```typescript
// Always load memories in parallel
const [working, persistent] = await Promise.all([
  loadWorkingMemory(sessionId),
  loadPersistentMemory(orgId)
])
```

### Organization Context Pattern
```typescript
// Every database query must include org_id
const { data, error } = await supabase
  .from('invoices')
  .select('*')
  .eq('organization_id', orgId) // NEVER FORGET THIS
```

### Real-time Updates Pattern
```typescript
// Subscribe to changes
const channel = supabase
  .channel('approvals')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'approvals',
    filter: `organization_id=eq.${orgId}`
  }, handleApprovalUpdate)
  .subscribe()
```

## Development Workflow

### Daily Development Cycle
1. Start Supabase locally: `npx supabase start`
2. Start Vite dev server: `npm run dev`
3. Test with organization context
4. Verify RLS policies work
5. Check memory persistence
6. Test edge functions

### Before Each Commit
- [ ] Organization isolation verified
- [ ] No API keys in frontend code
- [ ] Memory updates working
- [ ] Error handling in place
- [ ] Types properly defined

### Testing Checklist
- [ ] Can create account
- [ ] Can create organization
- [ ] Chat responds intelligently
- [ ] Memories persist between sessions
- [ ] Invoices created correctly
- [ ] Emails send properly
- [ ] Different orgs can't see each other's data
- [ ] Edge Functions respond within timeout
- [ ] Environment variables are properly set

## Common Gotchas to Avoid

### Security Gotchas
- **NEVER** put API keys in frontend
- **ALWAYS** include organization_id in queries
- **VERIFY** RLS policies are enabled
- **TEST** multi-tenant isolation

### Performance Gotchas
- Don't load all memories at once
- Cache embedding results
- Use database indexes
- Implement pagination early

### UX Gotchas
- Show loading states
- Handle errors gracefully
- Provide feedback immediately
- Keep responses under 2 seconds

## Quick Debugging Commands

```bash
# Check Supabase logs
npx supabase functions serve chat --debug

# Test Edge Function locally
curl -X POST http://localhost:54321/functions/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"test","sessionId":"123","organizationId":"456"}'

# Reset database
npx supabase db reset

# Check TypeScript errors
npx tsc --noEmit

# View Edge Function logs
npx supabase functions logs chat
```

## Resources & Documentation

### Essential Docs
- Supabase: https://supabase.io/docs
- OpenAI: https://platform.openai.com/docs
- Resend: https://resend.com/docs
- Stripe: https://stripe.com/docs
- shadcn/ui: https://ui.shadcn.com

### Project-Specific Rules
1. Mediterranean design system colors
2. Conversational UI is primary
3. Everything happens in Edge Functions
4. No external integrations needed
5. Simplicity over features

## Monitoring & Optimization

### Track Model Distribution
```sql
-- Create view to monitor routing effectiveness
CREATE VIEW model_usage_stats AS
SELECT 
  DATE(created_at) as date,
  operation_type,
  COUNT(*) FILTER (WHERE metadata->>'model' = 'gemini-flash') as gemini_count,
  COUNT(*) FILTER (WHERE metadata->>'model' = 'claude-haiku') as haiku_count,
  COUNT(*) FILTER (WHERE metadata->>'model' = 'claude-sonnet') as sonnet_count,
  COUNT(*) FILTER (WHERE metadata->>'model' = 'cached') as cache_count,
  AVG(tokens_used) as avg_tokens,
  SUM(tokens_used * 
    CASE metadata->>'model'
      WHEN 'claude-sonnet' THEN 0.015
      WHEN 'claude-haiku' THEN 0.005
      WHEN 'gemini-flash' THEN 0.0003
      ELSE 0
    END
  ) / 1000 as total_cost
FROM token_usage
GROUP BY DATE(created_at), operation_type;

-- Target metrics:
-- Gemini Flash: >70%
-- Cache: >40% 
-- Claude Sonnet: <5%
```

### When to Migrate to Cloudflare Workers

**Monitor these metrics:**
```sql
SELECT 
  COUNT(*) as total_customers,
  SUM(monthly_edge_function_invocations) as total_invocations,
  AVG(edge_function_cost_per_customer) as avg_cost
FROM usage_metrics;

-- Migrate when:
-- total_customers > 500 OR
-- edge_function_costs > $100/month OR
-- need_global_presence = true
```

**Migration is simple - code barely changes:**
```typescript
// Supabase Edge Function
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
serve(async (req) => { /* your code */ })

// Cloudflare Worker (future)
export default {
  async fetch(request) { /* same code */ }
}
```

### Cost Dashboard Component
```tsx
function CostOptimizationDashboard() {
  // Show real-time margins
  const currentMargin = calculateMargin();
  const targetMargin = 92;
  
  return (
    <div>
      <MarginGauge current={currentMargin} target={targetMargin} />
      <ModelDistributionChart />
      <CacheHitRateGraph />
      <OptimizationSuggestions />
    </div>
  );
}
```

## Launch Checklist for 93-95% Margins

- [ ] Gemini API configured
- [ ] Claude API configured
- [ ] Supabase Edge Functions deployed
- [ ] Complexity classifier working
- [ ] Response cache implemented
- [ ] Pattern library populated
- [ ] Token tracking accurate
- [ ] Model distribution monitoring
- [ ] Cache hit rate >30%
- [ ] Average response time <1s
- [ ] Cost per customer <$2

## The Most Important Thing

**Build for high margins from Day 1.** Start with 85-89% margins on Supabase (still excellent!), then optimize to 92% with Cloudflare when you have traction. The smart routing and caching work the same on both platforms.

Monitor these metrics religiously:
- Model distribution (70/25/5 target)
- Cache hit rate (40% target)
- Response time (<1s target)
- Cost per customer (<$3 target)

Remember: Your competitors using only GPT-4 have 50% margins. Your 85-89% margins (Supabase) or 92% margins (Cloudflare) mean you can:
- Price aggressively if needed
- Fund growth from revenue
- Build without outside capital
- Achieve profitability faster
- Start with what you have and optimize later

Good luck! You're building a business that's both user-friendly AND financially exceptional.