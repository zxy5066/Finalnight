#pragma once
#include "CoreMinimal.h"
#include "Engine/GameInstance.h"
#include "Core/FNSaveGame.h"
#include "FNGameInstance.generated.h"

UENUM(BlueprintType)
enum class EFNShopItem : uint8 { Sniper, AR, Ammo, Heart, Stone, SniperPower };

UCLASS()
class FINALNIGHT_API UFNGameInstance : public UGameInstance
{
	GENERATED_BODY()
public:
	virtual void Init() override;

	UPROPERTY(BlueprintReadOnly) TObjectPtr<UFNSaveGame> Save;

	// 0 = Hauptmenü, sonst zu startendes Level
	UPROPERTY(BlueprintReadWrite) int32 PendingLevel = 0;

	UFUNCTION(BlueprintCallable) void Persist();
	UFUNCTION(BlueprintCallable) void AddStars(int32 N);

	UFUNCTION(BlueprintPure) int32 ShopCost(EFNShopItem Item) const;
	UFUNCTION(BlueprintPure) bool ShopAvailable(EFNShopItem Item) const;
	UFUNCTION(BlueprintCallable) bool ShopBuy(EFNShopItem Item);
	// Verbraucht 1 Schuss (Sniper/AR). false = leer.
	UFUNCTION(BlueprintCallable) bool ConsumeAmmo();

	UFUNCTION(BlueprintPure) int32 MaxHearts() const { return 6 + (Save ? Save->ExtraHearts : 0); }
	UFUNCTION(BlueprintPure) float StoneDamage() const;
	UFUNCTION(BlueprintPure) float SniperDamage() const;
	UFUNCTION(BlueprintPure) float ARDamage() const;

	UFUNCTION(BlueprintCallable) void OpenGameMap();

	static constexpr const TCHAR* SlotName = TEXT("Finalnight");
};
