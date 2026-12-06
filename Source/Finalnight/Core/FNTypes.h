#pragma once
#include "CoreMinimal.h"
#include "FNTypes.generated.h"

// Physik der Geschosse (cm, s) – identisch für Flug und Vorschau
namespace FNBallistics
{
	constexpr float Gravity = 1400.f;        // cm/s²
	constexpr float CurveAccel = 1800.f;      // seitliche Beschleunigung bei voller Bogenspannung
	constexpr float MinSpeed = 1600.f;
	constexpr float MaxSpeed = 5200.f;
	constexpr float SniperSpeed = 14000.f;
	constexpr float SniperGravity = 250.f;
	constexpr float SniperCooldown = 1.1f;
	// AR: automatische Schnellfeuer-Schleuder (RT halten)
	constexpr float ARSpeed = 6000.f;
	constexpr float ARGravity = 900.f;
	constexpr float ARInterval = 0.125f;     // 8 Schuss/s
	constexpr float ARSpreadDeg = 1.8f;

	// Ein Integrationsschritt. Kurve = reine Richtungsänderung in der Horizontalen (Kreisbogen,
	// Radius = v² / (Curve * CurveAccel)) -> "Spannung als Bogenradius".
	inline void Step(FVector& Pos, FVector& Vel, float Curve, float Grav, float Dt)
	{
		const float H = FMath::Sqrt(Vel.X * Vel.X + Vel.Y * Vel.Y);
		if (!FMath::IsNearlyZero(Curve) && H > 1.f)
		{
			// Unreal: X vorwärts, Y rechts, Z oben. Rechts von (vx,vy) ist (-vy, vx).
			const float A = Curve * CurveAccel;
			const float VX = Vel.X, VY = Vel.Y;
			Vel.X += (-VY / H) * A * Dt;
			Vel.Y += (VX / H) * A * Dt;
			const float NH = FMath::Sqrt(Vel.X * Vel.X + Vel.Y * Vel.Y);
			Vel.X *= H / NH;
			Vel.Y *= H / NH;
		}
		Vel.Z -= Grav * Dt;
		Pos += Vel * Dt;
	}
}

UENUM(BlueprintType)
enum class EFNWeapon : uint8 { Sword, Slingshot, Sniper, AR };

// Trefferzone (Kopf / Bauch inkl. Rüstung / Beine)
UENUM(BlueprintType)
enum class EFNHitZone : uint8 { Head, Body, Legs };

// Schaden von Sniper und AR ist als Anteil der Lebenspunkte (Luft) einer Rüstungskammer
// definiert, damit er in allen 50 Levels gleich bleibt:
//   Sniper: Kopf 1 Schuss, Bauch 2 Schüsse, Bein 5 Schüsse.  AR: 8 Treffer (= 1 s Dauerfeuer).
// Bei Bossen gilt das pro Luftkammer.
namespace FNWeaponDamage
{
	inline float SniperFraction(EFNHitZone Z)
	{
		switch (Z)
		{
		case EFNHitZone::Head: return 1.f;
		case EFNHitZone::Body: return 0.5f;
		default: return 0.2f;
		}
	}
	constexpr float Epsilon = 1e-4f;
	constexpr int32 ARHitsToPop = 8;
	// Steinschleuder (gerade Flugbahn, Zielfernrohr, Zielhilfe 7°, Serienfeuer):
	// Schüsse bis zum Platzen [Level-1-Stein, Level-2-Stein]
	constexpr int32 SlingShotsNormal[2] = { 2, 1 };
	constexpr int32 SlingShotsBoss[2] = { 10, 5 };    // gesamt, exakt auf die Luftkammern verteilt
	constexpr float SlingSpeed = 11000.f;             // cm/s, keine Schwerkraft
	constexpr float SlingCooldown = 0.3f;
	constexpr float SlingAssistDeg = 7.f;
	inline float Sling(bool bBoss, int32 ChamberIndex, int32 BossChambers, bool bLevel2, float ChamberMaxHp)
	{
		const int32 L = bLevel2 ? 1 : 0;
		int32 Shots = SlingShotsNormal[L];
		if (bBoss)
		{
			const int32 N = FMath::Max(1, BossChambers);
			auto B = [N, L](int32 K) { return FMath::RoundToInt((float)(K * SlingShotsBoss[L]) / N); };
			Shots = FMath::Max(1, B(ChamberIndex + 1) - B(ChamberIndex));
		}
		return ChamberMaxHp / Shots + Epsilon;
	}
	// Schwert (Startwaffe): normale Gegner 5 Hiebe, Endbosse 10 Hiebe exakt auf die Kammern verteilt
	constexpr int32 SwordHitsNormal = 5;
	constexpr int32 SwordHitsBoss = 10;
	constexpr float SwordRange = 260.f;               // cm
	constexpr float SwordCooldown = 0.4f;
	inline float Sword(bool bBoss, int32 ChamberIndex, int32 BossChambers, float ChamberMaxHp)
	{
		int32 Hits = SwordHitsNormal;
		if (bBoss)
		{
			const int32 N = FMath::Max(1, BossChambers);
			auto B = [N](int32 K) { return FMath::RoundToInt((float)(K * SwordHitsBoss) / N); };
			Hits = FMath::Max(1, B(ChamberIndex + 1) - B(ChamberIndex));
		}
		return ChamberMaxHp / Hits + Epsilon;
	}
	inline float Sniper(EFNHitZone Z, float ChamberMaxHp) { return ChamberMaxHp * SniperFraction(Z) + Epsilon; }
	inline float AR(float ChamberMaxHp) { return ChamberMaxHp / ARHitsToPop + Epsilon; }
}

UENUM(BlueprintType)
enum class EFNAirState : uint8 { None, InBus, Skydive, Parachute };

UENUM(BlueprintType)
enum class EFNTeam : uint8 { Player, Enemy };

UENUM(BlueprintType)
enum class EFNEnemyType : uint8 { Wichtel, Flitzer, Dicker, Spaeher, Boss };

UENUM(BlueprintType)
enum class EFNEnemyMode : uint8 { Walk, Static, Boat, Fly };

// Kategorien der im Level platzierten Spawn-Punkte
UENUM(BlueprintType)
enum class EFNSpotType : uint8 { Street, Arcade, Roof, Bridge, Bank, Square, Tower };

UENUM(BlueprintType)
enum class EFNTheme : uint8 { Kramgasse, Lauben, Daecher, Zytglogge, Aare, Bruecken, Luftschiff, Muenster };

USTRUCT(BlueprintType)
struct FFNScaling
{
	GENERATED_BODY()
	UPROPERTY(BlueprintReadOnly) float EnemyHearts = 1.f;   // Herzen eines normalen Gegners
	UPROPERTY(BlueprintReadOnly) float EnemyDamage = 0.5f;  // Schaden pro Treffer (in Herzen)
	UPROPERTY(BlueprintReadOnly) float Accuracy = 1.f;      // Streufaktor (kleiner = genauer)
	UPROPERTY(BlueprintReadOnly) float FireRate = 1.f;
	UPROPERTY(BlueprintReadOnly) float SpeedMul = 1.f;
	UPROPERTY(BlueprintReadOnly) float RangeMul = 1.f;
};

USTRUCT(BlueprintType)
struct FFNLevelDef
{
	GENERATED_BODY()
	UPROPERTY(BlueprintReadOnly) int32 Level = 1;
	UPROPERTY(BlueprintReadOnly) int32 Round = 1;
	UPROPERTY(BlueprintReadOnly) EFNTheme Theme = EFNTheme::Kramgasse;
	UPROPERTY(BlueprintReadOnly) FText Name;
	UPROPERTY(BlueprintReadOnly) FText BossName;
	UPROPERTY(BlueprintReadOnly) FText Intro;
	UPROPERTY(BlueprintReadOnly) int32 EnemyCount = 4;
	UPROPERTY(BlueprintReadOnly) TArray<EFNEnemyType> AllowedTypes;
	UPROPERTY(BlueprintReadOnly) TArray<EFNSpotType> SpotMix;
	UPROPERTY(BlueprintReadOnly) int32 ForceSpaeher = 0;
	UPROPERTY(BlueprintReadOnly) EFNEnemyMode BossMode = EFNEnemyMode::Walk;
	UPROPERTY(BlueprintReadOnly) int32 BossChambers = 3;
	UPROPERTY(BlueprintReadOnly) bool bBossMinions = false;
	UPROPERTY(BlueprintReadOnly) int32 Balloons = 0;
	UPROPERTY(BlueprintReadOnly) int32 HeartPickups = 2;
	UPROPERTY(BlueprintReadOnly) int32 Seed = 0;
	UPROPERTY(BlueprintReadOnly) FFNScaling Scaling;
};
