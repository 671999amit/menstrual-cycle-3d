export function EggModel() {
  return (
    <group position={[0.8, 1.2, 1.7]}>
      <mesh castShadow>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial color="#fff9db" roughness={0.8} emissive="#f8d78b" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.1, 0.2, 0.1]}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshStandardMaterial color="#f9ddd0" transparent opacity={0.8} />
      </mesh>
    </group>
  )
}
