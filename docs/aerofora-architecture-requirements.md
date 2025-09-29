# AeroFora Architecture Requirements

## System Architecture Overview

### Core Architecture Principle
**Everything Native + Intelligently Optimized** - No external integrations, smart AI routing for 92% margins, aggressive caching for speed.

### Smart AI Router Architecture
```
User Input → Chat Interface → Complexity Classifier → Smart Router
                                        ↓
                 Simple (70%)      Medium (25%)      Complex (5%)
                      ↓                ↓                  ↓
              Gemini 1.5 Flash   Claude 3.5 Haiku   Claude 3.5 Sonnet
              ($0.075/1M input)    ($1/1M input)      ($3/1M input)
              ($0.30/1M output)    ($5/1M output)     ($15/1M output)
                      ↓                ↓                  ↓
                Response Cache → Final Response → Token Tracking
```

### Cost Optimization Built-In
- 70% of queries handled with ultra-low cost Gemini 1.5 Flash
- 40% cache hit rate for common patterns
- 30% token reduction through prompt optimization
- Result: 93-95% gross margins achievable from day one
- No self-hosting complexity needed

## Frontend Requirements

### Technology Stack
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- shadcn/ui for components
- Mediterranean design system

### Core Components Needed

#### Chat Interface
- Real-time message display
- Typing indicators
- Message history
- File upload capability
- Voice input (future)

#### Approval Cards
- Inline display in chat
- Real-time status updates
- Action buttons
- Preview capability
- Animation on state change

#### Simple Views
- Invoice list (read-only mostly)
- Client list (searchable)
- Basic analytics dashboard
- Document library
- Settings page

### Design Requirements

#### Mediterranean Design System
- Primary: Terracotta (#C99C78) - CTAs, user messages
- Background: Cream (#F5F3EF) - Main background  
- Secondary: Slate Blue (#7B8B99) - Professional elements
- Success: Olive Green (#7A8B61) - Growth indicators
- Text: Warm Brown (#6B5D51) - Grounding elements

Typography: Playfair Display (headings), Open Sans (body)

#### Design Principles
- Calm, not stressful
- Minimal, not cluttered
- Elegant, not complex
- Warm, not cold
- Professional, not playful

## Backend Requirements

### Infrastructure
- Supabase for all data, auth, AND Edge Functions (use what you're already paying for)
- PostgreSQL with pgvector extension
- Built-in Supabase caching (no separate Redis initially)
- Realtime subscriptions for live updates
- Migration path: Move to Cloudflare Workers at 500+ customers for cost optimization
- All models accessed via API (no self-hosting needed)

### AI Model Requirements

#### Three-Tier Model System
1. **Gemini 1.5 Flash (Simple Queries - 70%)**
   - Ultra-fast responses
   - Invoice creation, basic queries
   - Email templates, scheduling
   - 2M token context window
   - Cost: $0.075 per 1M input / $0.30 per 1M output tokens

2. **Claude 3.5 Haiku (Medium Complexity - 25%)**
   - Document analysis
   - Multi-step workflows
   - Complex email generation
   - Excellent reasoning capabilities
   - Cost: $1 per 1M input / $5 per 1M output tokens

3. **Claude 3.5 Sonnet (Complex Tasks - 5%)**
   - Strategic advice
   - Complex financial analysis
   - Creative content generation
   - Top-tier reasoning and analysis
   - Cost: $3 per 1M input / $15 per 1M output tokens

#### Complexity Classifier
- Fast classification model
- Runs in Supabase Edge Functions initially
- <50ms classification time
- Routes to appropriate model
- Learns from user feedback
- Easily portable to Cloudflare Workers later

### Caching Requirements

#### Response Cache System
- Pattern-based caching for common queries
- Semantic similarity matching
- 7-day cache TTL
- 40% target cache hit rate
- Redis for fast retrieval

#### Cache Tables
```sql
-- Response cache for common patterns
CREATE TABLE response_cache (
  id UUID PRIMARY KEY,
  pattern_hash TEXT UNIQUE,
  query_embedding vector(1536),
  response_template TEXT,
  variables JSONB,
  usage_count INTEGER DEFAULT 0,
  last_used TIMESTAMPTZ,
  ttl TIMESTAMPTZ
);

-- Pattern library for templates
CREATE TABLE pattern_library (
  id UUID PRIMARY KEY,
  pattern_type TEXT,
  pattern_regex TEXT,
  template_response TEXT,
  model_tier TEXT, -- 'cached', 'llama', 'haiku', 'gpt4'
  success_rate FLOAT
);
```

#### Cacheable Operations
- Invoice creation (standard formats)
- Email templates (common types)
- Status queries (revenue, tasks)
- Document templates
- Scheduling patterns
- Common questions

#### Memory System Tables
- **working_memory**: Current session context
- **persistent_memory**: Long-term facts
- **semantic_memory**: Learned patterns
- **episodic_memory**: Past interactions

#### Token Management Requirements

### Token Tracking System
- **Organization-Level Pool**: All users share org tokens
- **Real-Time Tracking**: Live usage updates
- **Transparent Display**: Usage bar in UI
- **Breakdown by Operation**: Show what uses tokens
- **No Hidden Costs**: Clear token cost per action

### Token Database Schema
```
token_usage
- organization_id (FK)
- tokens_used (integer)
- operation_type (text)
- user_id (FK)
- timestamp
- metadata (jsonb)

token_balance
- organization_id (FK)
- total_purchased (integer)
- total_used (integer)
- current_balance (integer)
- last_reset (timestamp)
```

### Token Consumption Rates
- Simple chat response: ~500 tokens
- Invoice creation: ~1,500 tokens
- Document analysis: ~3,000 tokens
- Complex workflow: ~5,000 tokens
- Memory operations: ~200 tokens

### Token Management Features
- **Usage Dashboard**: Real-time visualization
- **Alerts**: Notify at 80%, 90%, 100% usage
- **Auto Top-Up**: Optional automatic purchasing
- **Usage History**: Track patterns over time
- **Team Attribution**: See usage by team member (not limiting)

### Token UI Requirements
- Persistent usage bar in header
- Color coding (green > yellow > red)
- Click for detailed breakdown
- One-click token purchase
- Usage forecast based on patterns

## Security Requirements
- Row Level Security on ALL tables
- Organization isolation mandatory
- Soft deletes for audit trail
- Encrypted sensitive data
- API keys stored in Supabase Edge Function environment variables

### Edge Functions Requirements (Supabase First, Cloudflare Later)

#### Core Functions Needed
- Chat message handler
- Memory loader
- Document processor
- Invoice generator
- Email sender
- Approval handler
- Search function

#### Function Characteristics (Supabase Edge Functions)
- Deno runtime
- TypeScript native
- 60 second timeout (generous for development)
- Built-in Supabase client access
- Proper error handling
- Organization context validation
- Response caching in database

#### Migration to Cloudflare Workers (At Scale)
- Consider at 500+ paying customers
- When Edge Function costs exceed $100/month
- Code ports with minimal changes (both are JavaScript/TypeScript)
- Achieves final 92% margin target

### AI Integration Requirements

#### Google AI Integration (Gemini)
- Gemini 1.5 Flash for simple queries
- Extremely cost-effective
- 2M token context window
- Fast response times

#### Anthropic Integration (Claude)
- Claude 3.5 Haiku for medium complexity
- Claude 3.5 Sonnet for complex reasoning
- Function calling for actions
- Streaming responses for UX

#### Embeddings
- Gemini text embeddings for vectors
- Alternative: text-embedding-3-small from OpenAI

#### Memory Loading Strategy
- Parallel loading where possible
- Smart caching for performance
- Relevance-based retrieval
- Context window management

#### Document Processing
- PDF text extraction
- Smart chunking (500 token max)
- Overlap for context preservation
- Metadata preservation

## Memory System Requirements

### Working Memory
- Session-based storage
- Last 10 messages
- Active task context
- Expires after 24 hours
- Fast retrieval (<50ms)

### Persistent Memory
- Facts about business
- Client preferences
- Business rules
- Never expires
- Importance scoring

### Semantic Memory
- Learned patterns
- Success rate tracking
- Example storage
- Vector similarity search
- Pattern reinforcement

### Episodic Memory
- Past interactions
- Outcome tracking
- Effectiveness scoring
- Time-decay weighting
- Similarity search

## Document System Requirements

### Upload & Storage
- Support PDF, Word, Excel, images
- Max 10MB per file initially
- Organized by type
- Searchable metadata

### Processing Pipeline
- Text extraction
- Intelligent chunking
- Embedding generation
- Metadata extraction
- Keyword indexing

### Hybrid Search
- Vector similarity (semantic)
- Keyword matching (exact)
- Metadata filtering
- Relevance ranking
- Recency weighting

## HITL Approval Requirements

### Approval Flow
- Threshold detection
- Request generation
- Multi-channel notification
- Real-time status updates
- Audit logging

### Approval Interface
- In-chat cards
- Email links
- Mobile responsive
- Timeout handling
- Escalation paths

### Approval Rules
- Amount thresholds
- Operation types
- Client-specific rules
- Time-based rules
- Override capability

## Integration Requirements

### Email (Resend)
- Transactional emails
- Bulk sending
- Template management
- Attachment support
- Delivery tracking

### Payments (Stripe)
- Subscription billing
- Invoice payments
- Payment tracking
- Refund handling
- Webhook processing

### File Generation
- PDF creation
- Document templates
- Dynamic content
- Branding options
- Digital signatures (future)

## Prompt Optimization Requirements

### Prompt Compression Strategy
Reduce token usage by 30-50% through intelligent compression:

#### System Prompt Storage
```javascript
// Store in constants, not in prompts
const SYSTEM_CONTEXTS = {
  invoice: {
    format: 'standard',
    terms: 'net30',
    includeItems: true
  },
  email: {
    tone: 'professional',
    signature: true
  }
};

// Inject only when needed
const prompt = `Create invoice. Context: ${contextId}`;
// Not: "You are an AI assistant for a business that creates professional invoices with..."
```

#### Compressed Instructions
```
Before (150 tokens):
"You are a helpful AI assistant for a photography business. 
When creating invoices, please ensure you include all line items, 
calculate taxes properly, and format everything professionally..."

After (20 tokens):
"Photo biz. Invoice: std format, calc tax, pro tone."
```

#### Response Templates
```javascript
// Pre-compute common responses
const TEMPLATES = {
  invoice_created: "Invoice #{num} created for {client}: ${amount}",
  email_sent: "Email sent to {recipient}",
  appointment_scheduled: "Scheduled for {date} at {time}"
};

// Fill variables without AI
function fillTemplate(template: string, vars: object): string {
  return template.replace(/{(\w+)}/g, (_, key) => vars[key]);
}
```

### Token Budget Per Operation
- Simple query: 200-400 tokens max
- Medium query: 500-1000 tokens max
- Complex query: 1500-3000 tokens max
- Never exceed 5000 tokens per request

## Performance Requirements

### Response Times
- Chat response: <2 seconds
- Memory loading: <500ms total
- Document search: <1 second
- UI updates: <100ms
- Page load: <3 seconds

### Scalability Targets
#### Phase 1 (Supabase Only)
- 1,000 concurrent users
- 100K messages/day
- 10GB document storage
- 99.5% uptime
- Zero data loss

#### Phase 2 (After Cloudflare Migration)
- 10,000 concurrent users
- 1M messages/day
- 100GB document storage
- 99.9% uptime
- Zero data loss

### Optimization Strategies
- Database indexing on key fields
- Query result caching
- CDN for static assets
- Lazy loading for UI
- Background job processing

## Security Requirements

### Authentication
- Email/password with verification
- Password reset flow
- Session management
- MFA capability (future)
- OAuth providers (future)

### Authorization
- Organization-based isolation
- Role-based access (future)
- Operation permissions
- Data access controls
- API rate limiting

### Data Protection
- Encryption at rest
- Encryption in transit
- PII handling compliance
- Backup strategy
- Disaster recovery plan

## Monitoring Requirements

### System Monitoring
- Error tracking
- Performance metrics
- Usage analytics
- Cost tracking
- Uptime monitoring

### Business Metrics
- User engagement
- Feature usage
- Retention metrics
- Revenue tracking
- Support metrics

### AI Metrics
- Token usage
- Response quality
- Memory effectiveness
- Search relevance
- Learning patterns

## Development Environment Requirements

### Local Development
- Docker for Supabase
- Environment variables
- Hot reload
- Type safety
- Linting/formatting

### Testing Requirements
- Unit tests for functions
- Integration tests for flows
- Memory system tests
- Security tests
- Performance tests

### Deployment Pipeline
- Git-based workflow
- Automatic deployments
- Environment separation
- Rollback capability
- Migration management

## Non-Functional Requirements

### Usability
- Mobile responsive
- Accessibility compliance
- Intuitive navigation
- Clear error messages
- Helpful onboarding

### Reliability
- Graceful error handling
- Automatic retries
- Data consistency
- Transaction integrity
- Backup systems

### Maintainability
- Clear documentation
- Modular architecture
- Consistent patterns
- Version control
- Change tracking

## Constraints & Assumptions

### Technical Constraints
- Single-region deployment initially
- English language only initially
- 10MB file size limit
- 1000 invoice/month limit initially
- 5 team members max initially

### Business Constraints
- Solo founder development
- Bootstrap budget
- No dedicated support team
- Limited marketing budget
- Acquisition timeline (2-3 years)

### Assumptions
- Users have internet access
- Users comfortable with chat
- English-speaking markets
- Service-based businesses
- Basic technical literacy

## Future Considerations (Not MVP)

### Planned Enhancements
- Mobile applications
- Offline capability
- Voice interaction
- Multi-language support
- Advanced analytics
- API access
- Team collaboration
- White-label options

### Potential Integrations (Post-MVP)
- QuickBooks export
- Google Workspace
- Microsoft 365
- Bank connections
- Payment processors
- Marketing tools

Remember: **Build native first, integrate later (if ever).**