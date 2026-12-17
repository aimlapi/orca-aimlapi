import { describe, expect, it } from 'vitest'
import { MCP_SERVER_CATALOG } from '../mcp-servers/mcp-server-catalog'
import { BOT_MCP_APPS, botMcpAppUrl } from './bot-mcp-apps'

describe('AI/ML API app', () => {
  it('is offered by Add to <bot> and by Add an MCP server at its one hosted URL', () => {
    const app = BOT_MCP_APPS.find((entry) => entry.id === 'aimlapi')
    const listed = MCP_SERVER_CATALOG.find((entry) => entry.id === 'aimlapi')
    expect(app).toBeDefined()
    expect(listed).toMatchObject({
      name: 'AI/ML API',
      url: 'https://mcp.aimlapi.com/mcp',
      signIn: 'browser',
      category: 'coding'
    })
    expect(new URL(botMcpAppUrl(app!)).host).toBe('mcp.aimlapi.com')
  })

  it('signs in through OAuth in the browser: no blank to point it at another host, no key header', () => {
    const listed = MCP_SERVER_CATALOG.find((entry) => entry.id === 'aimlapi')!
    expect(listed.variable).toBeUndefined()
    expect(listed.headers).toBeUndefined()
    expect(botMcpAppUrl(listed, 'mcp.example.com')).toBe('https://mcp.aimlapi.com/mcp')
  })
})
