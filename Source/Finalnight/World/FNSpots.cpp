#include "World/FNSpots.h"
#include "World/FNAssets.h"
#include "Components/BillboardComponent.h"
#include "Components/SplineComponent.h"
#include "Components/BoxComponent.h"
#include "Components/SphereComponent.h"
#include "Components/StaticMeshComponent.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Player/FNCharacter.h"

static void AddEditorIcon(AActor* A)
{
	USceneComponent* Root = A->CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
	A->SetRootComponent(Root);
#if WITH_EDITORONLY_DATA
	UBillboardComponent* B = A->CreateEditorOnlyDefaultSubobject<UBillboardComponent>(TEXT("Icon"));
	if (B) B->SetupAttachment(Root);
#endif
}

AFNSpot::AFNSpot() { AddEditorIcon(this); }
AFNBossSpot::AFNBossSpot() { AddEditorIcon(this); }
AFNBalloonSpot::AFNBalloonSpot() { AddEditorIcon(this); }
AFNLandmark::AFNLandmark() { AddEditorIcon(this); }

AFNPath::AFNPath()
{
	Spline = CreateDefaultSubobject<USplineComponent>(TEXT("Spline"));
	SetRootComponent(Spline);
}

// ---------------- Trampolin ----------------
AFNTrampoline::AFNTrampoline()
{
	PrimaryActorTick.bCanEverTick = true;
	Frame = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Frame"));
	SetRootComponent(Frame);
	Frame->SetStaticMesh(FNAssets::Cylinder());
	Frame->SetRelativeScale3D(FVector(2.9f, 2.9f, 0.5f));
	Mat = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mat"));
	Mat->SetupAttachment(Frame);
	Mat->SetStaticMesh(FNAssets::Cylinder());
	Mat->SetRelativeLocation(FVector(0, 0, 52.f));
	Mat->SetRelativeScale3D(FVector(0.95f, 0.95f, 0.1f));
	Mat->SetCollisionEnabled(ECollisionEnabled::NoCollision);
	Trigger = CreateDefaultSubobject<UBoxComponent>(TEXT("Trigger"));
	Trigger->SetupAttachment(Frame);
	Trigger->SetBoxExtent(FVector(45.f, 45.f, 30.f));
	Trigger->SetRelativeLocation(FVector(0, 0, 80.f));
	Trigger->SetCollisionProfileName(TEXT("OverlapAllDynamic"));
}


void AFNTrampoline::BeginPlay()
{
	Super::BeginPlay();
	Trigger->OnComponentBeginOverlap.AddDynamic(this, &AFNTrampoline::OnOverlap);
	FNAssets::Tint(Mat, FNAssets::Cheerful(FMath::RandRange(0, 7)));
	FNAssets::Tint(Frame, FLinearColor(0.05f, 0.05f, 0.08f));
}

void AFNTrampoline::Tick(float Dt)
{
	Super::Tick(Dt);
	if (WobbleT > 0.f)
	{
		WobbleT = FMath::Max(0.f, WobbleT - Dt * 2.5f);
		const float S = FMath::Sin(WobbleT * 25.f) * WobbleT;
		Mat->SetRelativeScale3D(FVector(0.95f, 0.95f, 0.1f * (1.f - S * 2.f)));
		Mat->SetRelativeLocation(FVector(0, 0, 52.f - S * 20.f));
	}
}

void AFNTrampoline::OnOverlap(UPrimitiveComponent*, AActor* Other, UPrimitiveComponent*, int32, bool, const FHitResult&)
{
	ACharacter* C = Cast<ACharacter>(Other);
	if (!C || C->GetVelocity().Z > 100.f) return;
	float Speed = LaunchSpeed;
	if (AFNCharacter* P = Cast<AFNCharacter>(C)) Speed = P->IsJumpHeld() ? BoostSpeed : LaunchSpeed;
	C->LaunchCharacter(FVector(0, 0, Speed), false, true);
	if (AFNCharacter* P = Cast<AFNCharacter>(C)) P->OnTrampoline();
	Wobble();
}

// ---------------- Herz ----------------
AFNHeartPickup::AFNHeartPickup()
{
	PrimaryActorTick.bCanEverTick = true;
	Trigger = CreateDefaultSubobject<USphereComponent>(TEXT("Trigger"));
	Trigger->SetSphereRadius(90.f);
	Trigger->SetCollisionProfileName(TEXT("OverlapAllDynamic"));
	SetRootComponent(Trigger);
	Mesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));
	Mesh->SetupAttachment(Trigger);
	Mesh->SetStaticMesh(FNAssets::Sphere());
	Mesh->SetRelativeScale3D(FVector(0.5f));
	Mesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
}

void AFNHeartPickup::BeginPlay()
{
	Super::BeginPlay();
	Base = Mesh->GetRelativeLocation();
	Trigger->OnComponentBeginOverlap.AddDynamic(this, &AFNHeartPickup::OnOverlap);
	FNAssets::Tint(Mesh, FLinearColor(1.f, 0.1f, 0.25f));
}

void AFNHeartPickup::Tick(float Dt)
{
	Super::Tick(Dt);
	T += Dt;
	Mesh->SetRelativeLocation(Base + FVector(0, 0, 100.f + FMath::Sin(T * 3.f) * 15.f));
	Mesh->AddRelativeRotation(FRotator(0, Dt * 120.f, 0));
}

void AFNHeartPickup::OnOverlap(UPrimitiveComponent*, AActor* Other, UPrimitiveComponent*, int32, bool, const FHitResult&)
{
	if (AFNCharacter* P = Cast<AFNCharacter>(Other))
	{
		if (P->Hearts < P->MaxHearts)
		{
			P->Heal(1.f);
			Destroy();
		}
	}
}

// ---------------- Aare ----------------
AFNRiverVolume::AFNRiverVolume()
{
	PrimaryActorTick.bCanEverTick = true;
	bWaterVolume = true;
	FluidFriction = 0.6f;
}

FVector AFNRiverVolume::CurrentAt(const FVector& P) const
{
	if (FlowPath && FlowPath->Spline)
	{
		const FVector Dir = FlowPath->Spline->FindDirectionClosestToWorldLocation(P, ESplineCoordinateSpace::World);
		return Dir * FlowSpeed;
	}
	return Current;
}

void AFNRiverVolume::Tick(float Dt)
{
	Super::Tick(Dt);
	TArray<AActor*> Over;
	GetOverlappingActors(Over, ACharacter::StaticClass());
	for (AActor* A : Over)
	{
		ACharacter* C = Cast<ACharacter>(A);
		if (C && C->GetCharacterMovement() && C->GetCharacterMovement()->IsSwimming())
			C->AddActorWorldOffset(CurrentAt(C->GetActorLocation()) * Dt, true);
	}
}
