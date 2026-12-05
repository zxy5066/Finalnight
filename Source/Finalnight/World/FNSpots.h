#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "GameFramework/PhysicsVolume.h"
#include "Core/FNTypes.h"
#include "FNSpots.generated.h"

class USplineComponent;
class UBoxComponent;
class UStaticMeshComponent;
class USphereComponent;

// Spawnpunkt für Gegner. Im Level verteilen (Strasse, Laube, Dachfirst, Brücke, Ufer, Platz, Turm).
UCLASS()
class FINALNIGHT_API AFNSpot : public AActor
{
	GENERATED_BODY()
public:
	AFNSpot();
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Finalnight") EFNSpotType Type = EFNSpotType::Street;
};

// Bossposition pro Schauplatz. Für Boot/Luftschiff: Path (Spline) setzen.
UCLASS()
class FINALNIGHT_API AFNBossSpot : public AActor
{
	GENERATED_BODY()
public:
	AFNBossSpot();
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Finalnight") EFNTheme Theme = EFNTheme::Kramgasse;
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Finalnight") TObjectPtr<class AFNPath> Path;
};

// Parkplatz für einen Heissluftballon
UCLASS()
class FINALNIGHT_API AFNBalloonSpot : public AActor
{
	GENERATED_BODY()
public:
	AFNBalloonSpot();
};

// Markante Orte (z.B. "Muenster") – die Route des Luftbusses führt darüber.
UCLASS()
class FINALNIGHT_API AFNLandmark : public AActor
{
	GENERATED_BODY()
public:
	AFNLandmark();
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Finalnight") FName LandmarkName = TEXT("Muenster");
};

// Spline-Pfad (Bootsroute auf der Aare, Luftschiff-Runde, optional Busroute)
UCLASS()
class FINALNIGHT_API AFNPath : public AActor
{
	GENERATED_BODY()
public:
	AFNPath();
	UPROPERTY(VisibleAnywhere, BlueprintReadOnly) TObjectPtr<USplineComponent> Spline;
	UPROPERTY(EditAnywhere, BlueprintReadOnly, Category = "Finalnight") bool bLoop = false;
};

// Trampolin: schleudert Spieler (und Gegner) hoch auf die Dächer.
UCLASS()
class FINALNIGHT_API AFNTrampoline : public AActor
{
	GENERATED_BODY()
public:
	AFNTrampoline();
	virtual void BeginPlay() override;
	virtual void Tick(float Dt) override;
	UPROPERTY(VisibleAnywhere) TObjectPtr<UStaticMeshComponent> Mat;
	UPROPERTY(VisibleAnywhere) TObjectPtr<UStaticMeshComponent> Frame;
	UPROPERTY(VisibleAnywhere) TObjectPtr<UBoxComponent> Trigger;
	UPROPERTY(EditAnywhere, Category = "Finalnight") float LaunchSpeed = 3100.f;
	UPROPERTY(EditAnywhere, Category = "Finalnight") float BoostSpeed = 3600.f;
	void Wobble() { WobbleT = 1.f; }
private:
	UFUNCTION() void OnOverlap(UPrimitiveComponent* Comp, AActor* Other, UPrimitiveComponent* OtherComp, int32 Idx, bool bSweep, const FHitResult& Hit);
	float WobbleT = 0.f;
};

// Herz zum Einsammeln
UCLASS()
class FINALNIGHT_API AFNHeartPickup : public AActor
{
	GENERATED_BODY()
public:
	AFNHeartPickup();
	virtual void BeginPlay() override;
	virtual void Tick(float Dt) override;
	UPROPERTY(VisibleAnywhere) TObjectPtr<USphereComponent> Trigger;
	UPROPERTY(VisibleAnywhere) TObjectPtr<UStaticMeshComponent> Mesh;
private:
	UFUNCTION() void OnOverlap(UPrimitiveComponent* Comp, AActor* Other, UPrimitiveComponent* OtherComp, int32 Idx, bool bSweep, const FHitResult& Hit);
	float T = 0.f;
	FVector Base;
};

// Aare: Wasser-Volumen (Schwimmen) mit Strömung.
UCLASS()
class FINALNIGHT_API AFNRiverVolume : public APhysicsVolume
{
	GENERATED_BODY()
public:
	AFNRiverVolume();
	virtual void Tick(float Dt) override;
	// Strömung in cm/s (Weltkoordinaten). Alternativ FlowPath setzen: Strömung folgt dem Spline.
	UPROPERTY(EditAnywhere, Category = "Finalnight") FVector Current = FVector(200.f, 0.f, 0.f);
	UPROPERTY(EditAnywhere, Category = "Finalnight") TObjectPtr<AFNPath> FlowPath;
	UPROPERTY(EditAnywhere, Category = "Finalnight") float FlowSpeed = 200.f;
	FVector CurrentAt(const FVector& P) const;
};
