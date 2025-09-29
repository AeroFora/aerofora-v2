# MCP Servers Setup Guide for AeroFora

This guide covers the setup of Model Context Protocol (MCP) servers for the AeroFora AI-powered business operating system.

## Overview

MCP servers have been configured to provide enhanced capabilities:

1. **Memory Server** - Persistent memory across Claude sessions
2. **Sequential Thinking Server** - Structured reasoning capabilities
3. **GitHub Server** - GitHub repository integration
4. **PostgreSQL Server** - Direct database access for Supabase
5. **Filesystem Server** - Local file system access

## Installation Status

✅ All required MCP servers are installed globally:
- `@modelcontextprotocol/server-memory`
- `@modelcontextprotocol/server-sequential-thinking`
- `@modelcontextprotocol/server-github`
- `@modelcontextprotocol/server-postgres`
- Enhanced PostgreSQL server for better Supabase integration

## Configuration Files

### 1. Claude Desktop Configuration
Location: `C:\Users\danie\AppData\Roaming\Claude\claude_desktop_config.json`

The configuration includes:
```json
{
  "mcpServers": {
    "memory": {
      "command": "mcp-server-memory",
      "env": {
        "MEMORY_STORAGE_PATH": "C:\\Users\\danie\\aerofora-v2.0-businessOS\\.mcp\\memory"
      }
    },
    "sequential-thinking": {
      "command": "mcp-server-sequential-thinking"
    },
    "github": {
      "command": "mcp-server-github",
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": ""
      }
    },
    "postgres": {
      "command": "mcp-server-postgres",
      "env": {
        "POSTGRES_CONNECTION_STRING": ""
      }
    },
    "enhanced-postgres": {
      "command": "enhanced-postgres-mcp",
      "env": {
        "DATABASE_URL": "",
        "SCHEMA_NAME": "public"
      }
    },
    "filesystem": {
      "command": "mcp-server-filesystem",
      "args": ["C:\\Users\\danie\\aerofora-v2.0-businessOS"]
    }
  }
}
```

### 2. Environment Variables Template
Location: `C:\Users\danie\aerofora-v2.0-businessOS\.env.mcp.template`

## Setup Instructions

### Step 1: Configure GitHub Access (Required for GitHub MCP)

1. Go to [GitHub Personal Access Tokens](https://github.com/settings/tokens)
2. Click "Generate new token (classic)"
3. Select these scopes:
   - `repo` - Full control of private repositories
   - `read:org` - Read org membership
   - `read:user` - Read user profile data
4. Copy the generated token
5. Update the Claude configuration file with your token:
   ```json
   "env": {
     "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_your_actual_token_here"
   }
   ```

### Step 2: Configure Supabase/PostgreSQL Access (Required for Database MCP)

1. Get your Supabase connection string:
   - Go to your Supabase project dashboard
   - Navigate to Settings → Database
   - Copy the connection string (URI format)
   
2. Update both PostgreSQL configurations in the Claude config:
   ```json
   "postgres": {
     "command": "mcp-server-postgres",
     "env": {
       "POSTGRES_CONNECTION_STRING": "postgresql://postgres.xxxxxxxxxxxxxxxxxxxx:your_password@aws-0-us-west-1.pooler.supabase.com:6543/postgres"
     }
   },
   "enhanced-postgres": {
     "command": "enhanced-postgres-mcp",
     "env": {
       "DATABASE_URL": "postgresql://postgres.xxxxxxxxxxxxxxxxxxxx:your_password@aws-0-us-west-1.pooler.supabase.com:6543/postgres",
       "SCHEMA_NAME": "public"
     }
   }
   ```

### Step 3: Restart Claude Desktop

After updating the configuration:
1. Close Claude Desktop completely
2. Restart Claude Desktop
3. The MCP servers should now be available

## Server Capabilities

### Memory Server
- **Purpose**: Persistent memory across Claude sessions
- **Storage**: Local filesystem at `.mcp/memory/`
- **Use Cases**: Remember project context, user preferences, ongoing tasks

### Sequential Thinking Server
- **Purpose**: Structured reasoning and problem-solving
- **Use Cases**: Complex analysis, multi-step planning, logical reasoning chains

### GitHub Server
- **Purpose**: GitHub repository integration
- **Capabilities**: 
  - Browse repositories and files
  - Create and manage issues
  - Read pull requests and commits
  - Access repository metadata
- **Requirements**: GitHub Personal Access Token

### PostgreSQL Servers
- **Purpose**: Direct database access for AeroFora's Supabase backend
- **Capabilities**:
  - Execute SQL queries
  - Browse database schema
  - Analyze data patterns
  - Generate reports
- **Requirements**: Supabase connection string

### Filesystem Server
- **Purpose**: Local file system access
- **Scope**: Limited to the AeroFora project directory
- **Capabilities**: Read, write, and manage project files

## Troubleshooting

### MCP Servers Not Loading
1. Verify all environment variables are set correctly
2. Check that the paths in the configuration exist
3. Restart Claude Desktop
4. Check Claude Desktop logs for error messages

### GitHub Access Issues
- Verify token has correct scopes
- Check token hasn't expired
- Ensure token is properly formatted in config

### Database Connection Issues
- Verify Supabase connection string is correct
- Check database is accessible from your network
- Ensure password is properly URL-encoded

### Memory Server Issues
- Verify the `.mcp/memory` directory exists and is writable
- Check file permissions on Windows

## Integration with AeroFora

The MCP servers are configured to work seamlessly with AeroFora's architecture:

### Database Integration
- Direct access to Supabase tables for:
  - Organizations and user management
  - Token balance and usage tracking
  - Memory systems (working, persistent, semantic, episodic)
  - Business data (contacts, invoices, projects, tasks)

### Memory System Enhancement
- MCP memory server complements AeroFora's four-tier memory system
- Provides additional persistent storage for Claude sessions
- Enables continuity across development sessions

### Development Workflow
- GitHub integration for repository management
- Filesystem access for code editing and file management
- Sequential thinking for complex architectural decisions

## Security Considerations

- GitHub tokens are stored locally in Claude's configuration
- Database connection strings contain sensitive credentials
- Memory storage is local to your machine
- Filesystem access is restricted to the project directory

## Next Steps

1. Complete the environment variable configuration
2. Test each MCP server by asking Claude to use their capabilities
3. Integrate MCP functionality into your AeroFora development workflow

## Support

For issues with specific MCP servers:
- Memory Server: [GitHub Issues](https://github.com/modelcontextprotocol/servers)
- Sequential Thinking: [GitHub Issues](https://github.com/modelcontextprotocol/servers)
- GitHub Server: [GitHub Issues](https://github.com/modelcontextprotocol/servers)
- PostgreSQL Server: [GitHub Issues](https://github.com/modelcontextprotocol/servers)

For AeroFora-specific integration questions, refer to the project documentation in the `docs/` directory.