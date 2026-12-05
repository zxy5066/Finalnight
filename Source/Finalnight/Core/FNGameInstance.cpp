#include "Core/FNGameInstance.h"
#include "Core/FNLevelData.h"
#include "Kismet/GameplayStatics.h"

void UFNGameInstance::Init()
{
	Super::Init();
	if (UGameplayStatics::DoesSaveGameExist(SlotName, 0))
		Save = Cast<UFNSaveGame>(UGameplayStatics::LoadGameFromSlot(SlotName, 0));
	if (!Save)
		Save = Cast<UFNSaveGame>(UGameplayStatics::CreateSaveGameObject(UFNSaveGame::StaticClass()));
}

void UFNGameInstance::Persist()
{
	if (Save) UGameplayStatics::SaveGameToSlot(Save, SlotName, 0);
}

void UFNGameInstance::AddStars(int32 N)
{
	Save->FinalStars += N;
	Save->TotalStars += N;
	Persist();
}

int32 UFNGameInstance::ShopCost(EFNShopItem Item) const
{
	switch (Item)
	{
	case EFNShopItem::Sniper: return FNLevels::SniperCost;
	case EFNShopItem::AR: return FNLevels::ARCost;
	case EFNShopItem::Ammo: return FNLevels::AmmoCost;
	case EFNShopItem::Heart: return FNLevels::HeartCost(Save->ExtraHearts);
	case EFNShopItem::Stone: return FNLevels::StoneCost(Save->StonePower);
	case EFNShopItem::SniperPower: return FNLevels::SniperPowerCost(Save->SniperPower);
	}
	return 0;
}

bool UFNGameInstance::ShopAvailable(EFNShopItem Item) const
{
	switch (Item)
	{
	case EFNShopItem::Sniper: return !Save->bSniper;
	case EFNShopItem::AR: return !Save->bAR;
	case EFNShopItem::Ammo: return Save->bSniper || Save->bAR;
	case EFNShopItem::Heart: return Save->ExtraHearts < FNLevels::MaxExtraHearts;
	case EFNShopItem::Stone: return Save->StonePower < FNLevels::MaxUpgrade;
	case EFNShopItem::SniperPower: return Save->bSniper && Save->SniperPower < FNLevels::MaxUpgrade;
	}
	return false;
}

bool UFNGameInstance::ShopBuy(EFNShopItem Item)
{
	if (!ShopAvailable(Item)) return false;
	const int32 Cost = ShopCost(Item);
	if (Save->FinalStars < Cost) return false;
	Save->FinalStars -= Cost;
	switch (Item)
	{
	case EFNShopItem::Sniper: Save->bSniper = true; Save->Ammo += FNLevels::StarterAmmo; break;
	case EFNShopItem::AR: Save->bAR = true; Save->Ammo += FNLevels::StarterAmmo; break;
	case EFNShopItem::Ammo: Save->Ammo += FNLevels::AmmoPack; break;
	case EFNShopItem::Heart: Save->ExtraHearts++; break;
	case EFNShopItem::Stone: Save->StonePower++; break;
	case EFNShopItem::SniperPower: Save->SniperPower++; break;
	}
	Persist();
	return true;
}

bool UFNGameInstance::ConsumeAmmo()
{
	if (!Save || Save->Ammo <= 0) return false;
	Save->Ammo--;
	return true;
}

float UFNGameInstance::StoneDamage() const { return FNLevels::StoneDamage(Save->StonePower); }
float UFNGameInstance::SniperDamage() const { return FNLevels::SniperDamage(Save->SniperPower); }
float UFNGameInstance::ARDamage() const { return FNLevels::ARDamage(Save->StonePower); }

void UFNGameInstance::OpenGameMap()
{
	UGameplayStatics::OpenLevel(this, FName(*UGameplayStatics::GetCurrentLevelName(this)));
}
