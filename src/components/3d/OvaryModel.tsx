export function OvaryModel() {
  return (
    <group position={[2.2, 0.4, 0.2]}>
      <mesh castShadow>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color="#fef2f2" roughness={0.6} />
      </mesh>
      <mesh position={[-4.4, 0, 0]} castShadow>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color="#fef2f2" roughness={0.6} />
      </mesh>
    </group>
  )
}
