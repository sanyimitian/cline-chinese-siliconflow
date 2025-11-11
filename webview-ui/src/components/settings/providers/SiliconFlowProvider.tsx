import { DebouncedTextField } from "../common/DebouncedTextField"
import { ApiKeyField } from "../common/ApiKeyField"
import { useExtensionState } from "@/context/ExtensionStateContext"
import { normalizeApiConfiguration, getModeSpecificFields } from "../utils/providerUtils"
import { useApiConfigurationHandlers } from "../utils/useApiConfigurationHandlers"
import { ModelInfoView } from "../common/ModelInfoView"
import { Mode } from "@shared/storage/types"
import { siliconFlowDefaultBaseUrl, siliconFlowModels } from "@shared/api"
import { ModelSelector } from "../common/ModelSelector"

interface SiliconFlowProviderProps {
	showModelOptions: boolean
	isPopup?: boolean
	currentMode: Mode
}

export const SiliconFlowProvider = ({ showModelOptions, isPopup, currentMode }: SiliconFlowProviderProps) => {
	const { apiConfiguration } = useExtensionState()
	const { handleFieldChange, handleModeFieldsChange } = useApiConfigurationHandlers()

	const { selectedModelId, selectedModelInfo } = normalizeApiConfiguration(apiConfiguration, currentMode)
	const { siliconFlowModelId } = getModeSpecificFields(apiConfiguration, currentMode)
	const curatedModelSelected = selectedModelId && Object.prototype.hasOwnProperty.call(siliconFlowModels, selectedModelId)
	const curatedModelId = curatedModelSelected ? selectedModelId : ""

	const updateSiliconFlowModel = (modelId: string) => {
		const normalizedId = modelId.trim()
		const matchedInfo = normalizedId && siliconFlowModels[normalizedId as keyof typeof siliconFlowModels]

		handleModeFieldsChange(
			{
				siliconFlowModelId: { plan: "planModeSiliconFlowModelId", act: "actModeSiliconFlowModelId" },
				siliconFlowModelInfo: { plan: "planModeSiliconFlowModelInfo", act: "actModeSiliconFlowModelInfo" },
			},
			{
				siliconFlowModelId: normalizedId,
				siliconFlowModelInfo: matchedInfo,
			},
			currentMode,
		)
	}

	return (
		<div>
			<DebouncedTextField
				initialValue={apiConfiguration?.siliconFlowBaseUrl || siliconFlowDefaultBaseUrl}
				onChange={(value) => handleFieldChange("siliconFlowBaseUrl", value)}
				style={{ width: "100%", marginBottom: 10 }}
				type="url"
				placeholder="输入基础 URL...">
				<span style={{ fontWeight: 500 }}>基础 URL</span>
			</DebouncedTextField>

			<ApiKeyField
				initialValue={apiConfiguration?.siliconFlowApiKey || ""}
				onChange={(value) => handleFieldChange("siliconFlowApiKey", value)}
				providerName="硅基流动"
			/>

			<DebouncedTextField
				initialValue={siliconFlowModelId || ""}
				key={`siliconflow-model-${siliconFlowModelId || "empty"}`}
				onChange={updateSiliconFlowModel}
				style={{ width: "100%", marginBottom: 10 }}
				placeholder="输入模型 ID...">
				<span style={{ fontWeight: 500 }}>模型 ID</span>
			</DebouncedTextField>

			{showModelOptions && (
				<>
					<ModelSelector
						models={siliconFlowModels}
						selectedModelId={curatedModelId}
						onChange={(e: any) => updateSiliconFlowModel(e.target.value)}
						label="常用模型"
					/>

					<ModelInfoView selectedModelId={selectedModelId} modelInfo={selectedModelInfo} isPopup={isPopup} />
				</>
			)}
		</div>
	)
}
