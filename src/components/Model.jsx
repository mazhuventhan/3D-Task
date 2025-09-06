import { useGLTF } from "@react-three/drei";
import { useEffect } from "react";
export default function Model({ chestColor, bodyColor, hoodyColor, bandColor }) {
    const { scene, materials } = useGLTF("/image_10.glb");

    useEffect(() => {
        if (materials) {
            console.log(materials, "--->Materials")
            if (materials["Chest_2518"]) {
                materials["Chest_2518"].color.set(chestColor);
            }
            if (materials["Body_B Copy 2_2531"]) {
                materials["Body_B Copy 2_2531"].color.set(bodyColor);
            }
            if (materials["Hood_214695"] && materials["Lace_215311"]) {
                ["Hood_214695", "Lace_215311"].forEach((name) => {
                    if (materials[name]) {
                        materials[name].color.set(hoodyColor);
                    }
                });
            }

            if (materials["Bands_2513"] && materials["Bands Copy 1_2527"]) {
                ["Bands_2513", "Bands Copy 1_2527"].forEach((name) => {
                    if (materials[name]) {
                        materials[name].color.set(bandColor);
                    }
                });
            }
        }
    }, [materials, chestColor, bodyColor, hoodyColor, bandColor]);
    return <primitive object={scene} />;
}