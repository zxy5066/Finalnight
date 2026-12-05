using UnrealBuildTool;

public class FinalnightTarget : TargetRules
{
	public FinalnightTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Game;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("Finalnight");
	}
}
