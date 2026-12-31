import { Svg } from "@react-three/drei";
import resumeSvg from "@/assets/resume.svg";

type ResumeSVGProps = {
  position: [x: number, y: number, z: number];
  scale: number;
  rotationDeg: [x: number, y: number, z: number];
};

export const FloatingResume = ({
  position,
  scale,
  rotationDeg,
}: ResumeSVGProps) => {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const [rotationXRad, rotationYRad, rotationZRad] = rotationDeg.map(toRadians);

  return (
    <Svg
      src={resumeSvg}
      position={[position[0], position[1], position[2]]}
      scale={scale}
      rotation={[rotationXRad, rotationYRad, rotationZRad]}
      fillMaterial={{ color: "white" }}
      strokeMaterial={{ color: "#222" }}
    />
  );
};
