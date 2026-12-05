#pragma once
#include "CoreMinimal.h"
#include "Engine/StaticMesh.h"
#include "Materials/MaterialInterface.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Components/MeshComponent.h"

// Platzhalter aus dem Engine-Content, damit alles ohne eigene Assets läuft.
namespace FNAssets
{
	inline UStaticMesh* Sphere() { return LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere.Sphere")); }
	inline UStaticMesh* Cube() { return LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cube.Cube")); }
	inline UStaticMesh* Cylinder() { return LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cylinder.Cylinder")); }
	inline UStaticMesh* Cone() { return LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cone.Cone")); }
	inline UStaticMesh* Plane() { return LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Plane.Plane")); }
	inline UMaterialInterface* BaseMaterial() { return LoadObject<UMaterialInterface>(nullptr, TEXT("/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial")); }

	// Färbt eine Platzhalter-Mesh (BasicShapeMaterial hat den Parameter "Color").
	inline UMaterialInstanceDynamic* Tint(UMeshComponent* Mesh, const FLinearColor& Color, int32 Slot = 0)
	{
		if (!Mesh) return nullptr;
		UMaterialInterface* Base = Mesh->GetMaterial(Slot);
		if (!Base) Base = BaseMaterial();
		UMaterialInstanceDynamic* MID = UMaterialInstanceDynamic::Create(Base, Mesh);
		MID->SetVectorParameterValue(TEXT("Color"), Color);
		MID->SetVectorParameterValue(TEXT("BaseColor"), Color);
		Mesh->SetMaterial(Slot, MID);
		return MID;
	}

	inline FLinearColor Cheerful(int32 I)
	{
		static const FLinearColor C[] = {
			FLinearColor(1.f, 0.35f, 0.39f), FLinearColor(1.f, 0.9f, 0.3f), FLinearColor(0.21f, 0.65f, 1.f),
			FLinearColor(0.42f, 0.95f, 0.47f), FLinearColor(1.f, 0.62f, 0.11f), FLinearColor(0.78f, 0.49f, 1.f),
			FLinearColor(1.f, 0.44f, 0.65f), FLinearColor(0.02f, 0.84f, 0.63f) };
		return C[((I % 8) + 8) % 8];
	}
}
