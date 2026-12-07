import { useEffect, useMemo, type ReactNode } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, useGLTF, useTexture } from "@react-three/drei";
import { Mesh, MeshBasicMaterial, SRGBColorSpace } from "three";
import { projects, type ProjectItem } from "@/data/portfolio";

const model = "/models/desk-opt.glb";
const decoderPath = "/draco/";
const projectImages = Object.fromEntries(projects.map(project => [project.id, project.image]));

interface DeskProps {
  project: ProjectItem;
  lamp: boolean;
  nextProject: () => void;
  toggleLamp: () => void;
}

function Desk({ project, lamp, nextProject, toggleLamp }: DeskProps) {
  const { scene, nodes } = useGLTF(model, decoderPath);
  const textures = useTexture(projectImages);
  const source = textures[project.id];
  const texture = useMemo(() => {
    const copy = source.clone();
    copy.colorSpace = SRGBColorSpace;
    copy.flipY = false;
    copy.needsUpdate = true;
    return copy;
  }, [source]);

  const screenMaterial = useMemo(() => new MeshBasicMaterial({ map: texture, toneMapped: false }), [texture]);
  useEffect(() => () => {
    screenMaterial.dispose();
    texture.dispose();
  }, [screenMaterial, texture]);

  const screen = nodes.MonitorScreen;
  const lampNode = useMemo(() => nodes.DeskLamp?.clone(true), [nodes]);
  const modelWithoutScreen = useMemo(() => {
    const copy = scene.clone(true);
    copy.getObjectByName("MonitorScreen")?.removeFromParent();
    copy.getObjectByName("DeskLamp")?.removeFromParent();
    return copy;
  }, [scene]);

  if (!(screen instanceof Mesh) || !lampNode) throw new Error("El modelo del escritorio está incompleto.");

  return (
    <>
      <Environment resolution={64} frames={1} environmentIntensity={lamp ? 0.75 : 0.35}>
        <Lightformer position={[0, 3, 2]} scale={[5, 2, 1]} intensity={1.5} color="#c3b7ff" />
        <Lightformer position={[-3, 1, 1]} scale={[2, 3, 1]} intensity={0.65} color="#ffd6a5" />
      </Environment>
      <ambientLight intensity={lamp ? 0.62 : 0.38} />
      <hemisphereLight args={["#b4a3ff", "#2a1b43", 1.3]} />
      <directionalLight position={[-4, 6, 5]} color="#cfc5ff" intensity={2.25} />
      <directionalLight position={[3, 4, -4]} color="#a68cff" intensity={1.65} />
      <pointLight position={[-1.5, 1.35, 0.22]} color="#ffd6a5" intensity={lamp ? 7 : 0} distance={4} />
      <primitive object={modelWithoutScreen} />
      <mesh position={screen.position} rotation={screen.rotation} geometry={screen.geometry} material={screenMaterial}
        onClick={event => { event.stopPropagation(); nextProject(); }} />
      <primitive object={lampNode} />
      <mesh position={[-1.64, 0.86, -0.22]}
        onClick={event => { event.stopPropagation(); toggleLamp(); }}>
        <boxGeometry args={[0.8, 1.5, 0.72]} />
        <meshBasicMaterial colorWrite={false} depthWrite={false} />
      </mesh>
    </>
  );
}

function Controls({ active }: { active: boolean }) {
  const { camera, gl } = useThree();
  return (
    <OrbitControls camera={camera} domElement={gl.domElement} enabled={active} enablePan={false}
      target={[0, 0.23, 0]} minDistance={5.4} maxDistance={10}
      minPolarAngle={0.62} maxPolarAngle={1.53} minAzimuthAngle={-0.95} maxAzimuthAngle={0.95} />
  );
}

export default function DeskScene({ active, fallback, ...props }: DeskProps & {
  active: boolean;
  fallback: ReactNode;
}) {
  return (
    <Canvas aria-hidden="true" fallback={fallback} frameloop={active ? "demand" : "never"}
      dpr={[1, 1.6]} camera={{ position: [3.65, 2.6, 6.35], fov: 39 }}
      gl={{ alpha: true, antialias: true }}>
      <Desk {...props} />
      <Controls active={active} />
    </Canvas>
  );
}
