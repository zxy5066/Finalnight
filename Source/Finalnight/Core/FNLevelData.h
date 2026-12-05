#pragma once
#include "CoreMinimal.h"
#include "Core/FNTypes.h"

// 50 Levels aus 8 Schauplätzen; jede Runde (8 Levels) schwerer.
namespace FNLevels
{
	constexpr int32 Count = 50;
	FFNScaling Scaling(int32 Level);
	FFNLevelDef Get(int32 Level);
	FText ThemeName(EFNTheme Theme);

	// Shop
	constexpr int32 SniperCost = 1000;
	constexpr int32 AmmoCost = 200;          // Munitionspaket für Sniper + AR
	constexpr int32 AmmoPack = 1000;
	constexpr int32 StarterAmmo = 100;       // beim Kauf einer Waffe dabei
	constexpr int32 ARCost = 1000;
	constexpr int32 LevelClearStars = 50;    // pro gewonnenem Level
	inline int32 HeartCost(int32 Owned) { return 15 * (Owned + 1); }
	inline int32 StoneCost(int32 Lvl) { return 20 * (Lvl + 1); }
	inline int32 SniperPowerCost(int32 Lvl) { return 25 * (Lvl + 1); }
	constexpr int32 MaxExtraHearts = 14;     // 6 + 14 = 20
	constexpr int32 MaxUpgrade = 8;
	inline float StoneDamage(int32 Lvl) { return 1.f + 0.5f * Lvl; }
	inline float SniperDamage(int32 Lvl) { return 3.f + Lvl; }
	inline float ARDamage(int32 StoneLvl) { return 0.5f + 0.25f * StoneLvl; }
}
