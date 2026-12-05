#include "Core/FNLevelData.h"

#define LOCTEXT_NAMESPACE "FNLevels"

namespace
{
	struct FTheme
	{
		FText Name, Boss, Intro;
		TArray<EFNSpotType> Spots;
		EFNEnemyMode BossMode;
		int32 ExtraChambers;
		bool bMinions;
		int32 ForceSpaeher;
		int32 Balloons;
	};

	const TArray<FTheme>& Themes()
	{
		static TArray<FTheme> T = {
			{ LOCTEXT("T0", "Kramgasse"), LOCTEXT("B0", "Wichtelhauptmann Bruno"),
			  LOCTEXT("I0", "Die Wichtel haben die Kramgasse besetzt. Lass ihre Gummi-Rüstungen platzen!"),
			  { EFNSpotType::Street, EFNSpotType::Street, EFNSpotType::Arcade }, EFNEnemyMode::Walk, 0, false, 0, 0 },
			{ LOCTEXT("T1", "Lauben-Labyrinth"), LOCTEXT("B1", "Laubenlurch Lotti"),
			  LOCTEXT("I1", "Unter den Lauben verstecken sie sich hinter den Pfeilern. Kurvenschuss mit LB/RB!"),
			  { EFNSpotType::Arcade, EFNSpotType::Arcade, EFNSpotType::Street }, EFNEnemyMode::Walk, 0, false, 0, 0 },
			{ LOCTEXT("T2", "Über den Dächern"), LOCTEXT("B2", "Dachdecker Dario"),
			  LOCTEXT("I2", "Späher auf den Dächern! Trampoline und Fallschirm bringen dich hinauf."),
			  { EFNSpotType::Roof, EFNSpotType::Roof, EFNSpotType::Street }, EFNEnemyMode::Static, 1, false, 3, 0 },
			{ LOCTEXT("T3", "Zytglogge"), LOCTEXT("B3", "Uhrwerk-Ueli"),
			  LOCTEXT("I3", "Der Boss thront auf der Zytglogge. Ziele im hohen Bogen!"),
			  { EFNSpotType::Street, EFNSpotType::Arcade, EFNSpotType::Roof }, EFNEnemyMode::Static, 1, false, 0, 0 },
			{ LOCTEXT("T4", "Aare-Bootsfahrt"), LOCTEXT("B4", "Kapitän Käthi"),
			  LOCTEXT("I4", "Der Boss treibt im Gummiboot auf der Aare. Schnapp dir den Ballon!"),
			  { EFNSpotType::Bank, EFNSpotType::Bridge, EFNSpotType::Bank }, EFNEnemyMode::Boat, 0, false, 0, 1 },
			{ LOCTEXT("T5", "Brückenschlacht"), LOCTEXT("B5", "Brückenwart Bänz"),
			  LOCTEXT("I5", "Auf den Brücken wird es eng – fällst du in die Aare, schwimm!"),
			  { EFNSpotType::Bridge, EFNSpotType::Bridge, EFNSpotType::Bank, EFNSpotType::Street }, EFNEnemyMode::Walk, 0, false, 0, 0 },
			{ LOCTEXT("T6", "Luftschiff-Alarm"), LOCTEXT("B6", "Zeppelin-Zita"),
			  LOCTEXT("I6", "Ein Gummi-Luftschiff kreist über der Altstadt! Steig in den Heissluftballon."),
			  { EFNSpotType::Roof, EFNSpotType::Street, EFNSpotType::Tower }, EFNEnemyMode::Fly, 0, false, 0, 2 },
			{ LOCTEXT("T7", "Münster-Finale"), LOCTEXT("B7", "Gummikönig Kuno"),
			  LOCTEXT("I7", "Das grosse Fest auf dem Münsterplatz. Der König ruft ständig Verstärkung!"),
			  { EFNSpotType::Street, EFNSpotType::Square, EFNSpotType::Roof, EFNSpotType::Arcade }, EFNEnemyMode::Walk, 1, true, 0, 0 },
		};
		return T;
	}

	const TCHAR* Roman[] = { TEXT(""), TEXT("I"), TEXT("II"), TEXT("III"), TEXT("IV"), TEXT("V"), TEXT("VI"), TEXT("VII") };
}

FText FNLevels::ThemeName(EFNTheme Theme)
{
	return Themes()[(int32)Theme].Name;
}

FFNScaling FNLevels::Scaling(int32 L)
{
	FFNScaling S;
	S.EnemyHearts = 1.f + (L - 1) / 3.f;                       // L1: 1 Herz … L50: ~17 Herzen
	S.EnemyDamage = 0.5f * (1 + (L - 1) / 5);                  // L1: ½ Herz … L50: 5 Herzen
	S.Accuracy = FMath::Max(0.35f, 1.25f - L * 0.018f);
	S.FireRate = 1.f + L * 0.012f;
	S.SpeedMul = 1.f + L * 0.006f;
	S.RangeMul = 1.f + L * 0.004f;
	return S;
}

FFNLevelDef FNLevels::Get(int32 L)
{
	L = FMath::Clamp(L, 1, Count);
	const int32 TI = (L - 1) % Themes().Num();
	const FTheme& Th = Themes()[TI];
	FFNLevelDef D;
	D.Level = L;
	D.Round = (L - 1) / Themes().Num() + 1;
	D.Theme = (EFNTheme)TI;
	D.Name = D.Round > 1
		? FText::Format(LOCTEXT("NameRound", "{0} {1}"), Th.Name, FText::FromString(Roman[FMath::Min(D.Round, 7)]))
		: Th.Name;
	D.BossName = D.Round > 1
		? FText::Format(LOCTEXT("BossRound", "{0} ({1}. Runde)"), Th.Boss, D.Round)
		: Th.Boss;
	D.Intro = Th.Intro;
	D.EnemyCount = FMath::Min(22, 4 + FMath::FloorToInt(L * 0.35f));
	D.AllowedTypes = { EFNEnemyType::Wichtel };
	if (L >= 3) D.AllowedTypes.Add(EFNEnemyType::Flitzer);
	if (L >= 4) D.AllowedTypes.Add(EFNEnemyType::Spaeher);
	if (L >= 6) D.AllowedTypes.Add(EFNEnemyType::Dicker);
	D.SpotMix = Th.Spots;
	D.ForceSpaeher = Th.ForceSpaeher;
	D.BossMode = Th.BossMode;
	D.BossChambers = FMath::Min(6, 3 + (D.Round - 1) / 2 + Th.ExtraChambers);
	D.bBossMinions = Th.bMinions;
	D.Balloons = Th.Balloons > 0 ? Th.Balloons : (L % 3 == 0 ? 1 : 0);
	D.HeartPickups = 2 + L / 10;
	D.Seed = L * 7919;
	D.Scaling = Scaling(L);
	return D;
}

#undef LOCTEXT_NAMESPACE
