import z from '@deepseek-ai/schemastery'
import type { ArchiveLimits } from './archive.ts'
import type { InlineProvider } from '../shared/models.ts'
import type { StartMode } from '../shared/types.ts'

export interface Config extends ArchiveLimits {
  dataDir: string
  maxStoredArchiveBytes: number
  maxSnapshotBytes: number
  maxContextBytes: number
  maxProfileBytes: number
  maxMemoryEntries: number
  maxSummaryBytes: number
  maxAttachmentBytes: number
  maxAttachmentTextBytes: number
  maxPdfPages: number
  maxToolSteps: number
  maxOutputTokens: number
  previewTtlMs: number
  temporaryIdleMs: number
  autoTitles: boolean
  startMode: StartMode
  maxWorkBytes: number
  maxWorkSessions: number
  inlineProvider?: InlineProvider
}
export const Config: z<Config> = z.object({
  dataDir: z.string().required(),
  maxUploadBytes: z.natural().min(1).default(64 * 1024 * 1024),
  maxArchiveBytes: z.natural().min(1).default(256 * 1024 * 1024),
  maxStoredArchiveBytes: z.natural().min(1).default(512 * 1024 * 1024),
  maxConversations: z.natural().min(1).default(10000),
  maxNodes: z.natural().min(1).default(500000),
  maxZipEntries: z.natural().min(1).default(100000),
  maxSnapshotBytes: z.natural().min(1024).default(24000),
  maxContextBytes: z.natural().min(4096).default(512 * 1024).description('Bytes one model request may carry; a route that discloses a smaller context window gets less, and long chats condense their oldest turns to fit'),
  maxProfileBytes: z.natural().min(1).default(24000),
  maxMemoryEntries: z.natural().min(1).default(1000),
  maxSummaryBytes: z.natural().min(1024).default(16000),
  maxAttachmentBytes: z.natural().min(1).default(16 * 1024 * 1024),
  maxAttachmentTextBytes: z.natural().min(1024).default(24000),
  maxPdfPages: z.natural().min(1).default(500),
  maxToolSteps: z.natural().min(1).default(48).description('Model steps with tool calls in one reply; after the last one the model answers without more tools'),
  maxOutputTokens: z.natural().min(1).default(8192).description('Output tokens one background answer may use, thinking included: titles, condensed history, the memory summary and hand-off briefs. A request also leaves this much of the route\'s context window free for the reply. A reply itself is held to the route\'s own output limit'),
  previewTtlMs: z.natural().min(1).default(15 * 60 * 1000),
  temporaryIdleMs: z.natural().min(1000).default(60 * 1000),
  autoTitles: z.boolean().default(true).description('After the first reply, the chat model writes a short title from the first exchange, unless the person renamed the chat'),
  startMode: z.union(['chat', 'work'] as const).default('chat').description('The Mode each launch opens in: Chat\'s page, or Work\'s Conversation view'),
  maxWorkBytes: z.natural().min(1024).default(24000).description('Bytes one Memory Lookup or Work Records result may carry'),
  maxWorkSessions: z.natural().min(1).default(50).description('Most recent Work sessions one Work Records search reads'),
  inlineProvider: z.union([z.const(undefined), z.object({
    baseURL: z.string().required(),
    credentialRef: z.string().required(),
    models: z.array(z.union([z.string(), z.object({
      id: z.string().required(),
      baseURL: z.string(),
      credentialRef: z.string(),
      provider: z.string().description('Harness provider id whose listing of this model the route takes over when several providers list it; without it such a model is listed on its own'),
    }).description('A model sent to its own endpoint or credential reference instead of the route\'s')])).required(),
  })]),
})
