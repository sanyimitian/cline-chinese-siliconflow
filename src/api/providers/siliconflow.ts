import { Anthropic } from "@anthropic-ai/sdk"
import { ApiHandler } from "../"
import { OpenAiHandler } from "./openai"
import { openAiModelInfoSaneDefaults, OpenAiCompatibleModelInfo, siliconFlowDefaultBaseUrl } from "../../shared/api"

interface SiliconFlowHandlerOptions {
	siliconFlowApiKey?: string
	siliconFlowBaseUrl?: string
	siliconFlowModelId?: string
	siliconFlowModelInfo?: OpenAiCompatibleModelInfo
	reasoningEffort?: string
}

export class SiliconFlowHandler implements ApiHandler {
	private readonly handler: OpenAiHandler

	constructor(options: SiliconFlowHandlerOptions) {
		this.handler = new OpenAiHandler({
			openAiApiKey: options.siliconFlowApiKey,
			openAiBaseUrl: options.siliconFlowBaseUrl || siliconFlowDefaultBaseUrl,
			openAiModelId: options.siliconFlowModelId,
			openAiModelInfo: options.siliconFlowModelInfo || openAiModelInfoSaneDefaults,
			reasoningEffort: options.reasoningEffort,
		})
	}

	createMessage(systemPrompt: string, messages: Anthropic.Messages.MessageParam[]) {
		return this.handler.createMessage(systemPrompt, messages)
	}

	getModel() {
		return this.handler.getModel()
	}
}
