using UnrealBuildTool;

public class FinalnightEditorTarget : TargetRules
{
	public FinalnightEditorTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Editor;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("Finalnight");
	}
}
