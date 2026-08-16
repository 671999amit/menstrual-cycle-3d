import { useMemo } from 'react'

export function FollicleModel() {
  const follicles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => ({
        position: [
          Math.sin(index * 0.9) * 1.8,
          Math.cos(index * 0.6) * 0.8,
          Math.cos(index * 0.8) * 1.6,
        ] as [number, number, number],
        scale: 0.12 + (index % 4) * 0.06,
      })),
    [],
  )

  return (
    <group position={[0, 0.4, 0.2]}>
      {follicles.map((follicle, index) => (
        <mesh key={index} position={follicle.position} scale={follicle.scale}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#f5f0ff" transparent opacity={0.8} emissive="#d8c9ff" emissiveIntensity={0.2} />
        </mesh>
      ))}
    </group>
  )
}
