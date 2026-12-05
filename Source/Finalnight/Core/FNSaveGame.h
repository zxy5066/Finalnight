#pragma once
#include "CoreMinimal.h"
#include "GameFramework/SaveGame.h"
#include "FNSaveGame.generated.h"

UCLASS()
class FINALNIGHT_API UFNSaveGame : public USaveGame
{
	GENERATED_BODY()
public:
	UPROPERTY(SaveGame) int32 Unlocked = 1;
	UPROPERTY(SaveGame) int32 FinalStars = 0;      // Währung
	UPROPERTY(SaveGame) int32 TotalStars = 0;
	UPROPERTY(SaveGame) bool bSniper = false;
	UPROPERTY(SaveGame) bool bAR = false;
	UPROPERTY(SaveGame) int32 Ammo = 0;          // gemeinsamer Vorrat für Sniper + AR
	UPROPERTY(SaveGame) int32 ExtraHearts = 0;
	UPROPERTY(SaveGame) int32 StonePower = 0;
	UPROPERTY(SaveGame) int32 SniperPower = 0;
	UPROPERTY(SaveGame) bool bMusic = true;
	UPROPERTY(SaveGame) TMap<int32, float> BestTimes;
};
