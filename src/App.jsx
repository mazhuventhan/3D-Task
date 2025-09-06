import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Center } from "@react-three/drei";
import Model from "./components/Model";
export default function App() {
  const [chestColor, setChestColor] = useState("#ff0000");
  const [bodyColor, setBodyColor] = useState("#00ff00");
  const [hoodyColor, setHoodyColor] = useState("#0000ff");
  const [bandColor, setBandColor] = useState("#ff00ff");
  return (
    <div className="container-fluid" style={{ height: "100vh" }}>
      <div className="row h-100">
        <div
          className="col-md-3 col-12 bg-dark text-light d-flex align-items-start p-3" >
          <div>
            <h3>Change Color</h3>
            <div className="d-flex justify-content-between align-items-start mb-3 mt-3">
              <label>Chest</label>
              <input
                type="color"
                value={chestColor}
                onChange={(e) => setChestColor(e.target.value)}
                style={{ marginLeft: 10 }}
              />
            </div>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <label>Body</label>
              <input
                type="color"
                value={bodyColor}
                onChange={(e) => setBodyColor(e.target.value)}
                style={{ marginLeft: 10 }}
              />
            </div>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <label>Hoody</label>
              <input
                type="color"
                value={hoodyColor}
                onChange={(e) => setHoodyColor(e.target.value)}
                style={{ marginLeft: 10 }}
              />
            </div>
            <div className="d-flex justify-content-between align-items-start">
              <label>Bands</label>
              <input
                type="color"
                value={bandColor}
                onChange={(e) => setBandColor(e.target.value)}
                style={{ marginLeft: 10 }}
              />
            </div>
          </div>
        </div>

        <div className="col-md-9 col-12 p-0" style={{ height: "100%" }}>
          <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <Suspense fallback={null}>
              <Center>
                <Model
                  chestColor={chestColor}
                  bodyColor={bodyColor}
                  hoodyColor={hoodyColor}
                  bandColor={bandColor} />
              </Center>
            </Suspense>
            <OrbitControls enablePan enableZoom enableRotate />
          </Canvas>
        </div>
      </div>
    </div>
  );
}
