import { Suspense, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Html, OrbitControls } from '@react-three/drei'
import {
  Armchair,
  Box,
  Building2,
  House,
  Moon,
  RotateCcw,
  Ruler,
  Sun,
  View,
} from 'lucide-react'
import { getLayout } from '../data/layouts'
import { cn } from '../lib/format'

const palette = {
  living: '#efe3cf',
  kitchen: '#e3edee',
  bedroom: '#f0e2d3',
  bath: '#dcebea',
  balcony: '#d6d2c4',
  terrace: '#d2cec0',
  dining: '#f1e5d1',
  study: '#e8e2d2',
  lounge: '#ede3d2',
  garden: '#c6ddbe',
  laundry: '#e0e7e4',
}

const wallColor = '#f7f4ec'
const accent = '#0d9668'

function BoxMesh({
  position,
  args,
  color,
  emissive = '#000000',
  emissiveIntensity = 0,
  roughness = 0.82,
  metalness = 0.04,
  transparent = false,
  opacity = 1,
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        roughness={roughness}
        metalness={metalness}
        transparent={transparent}
        opacity={opacity}
      />
    </mesh>
  )
}

function Plant({ position, scale = 1, color = '#3f8a68' }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.12, 0.24, 10]} />
        <meshStandardMaterial color="#b47a1e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.46, 0]} castShadow>
        <icosahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh position={[0.14, 0.6, 0.05]} castShadow>
        <icosahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
    </group>
  )
}

function Chair({ position, rotation = [0, 0, 0], color = '#7c8b94' }) {
  return (
    <group position={position} rotation={rotation}>
      <BoxMesh args={[0.42, 0.08, 0.42]} position={[0, 0.45, 0]} color={color} />
      <BoxMesh args={[0.42, 0.5, 0.08]} position={[0, 0.7, -0.17]} color={color} />
      {[
        [-0.16, -0.16],
        [0.16, -0.16],
        [-0.16, 0.16],
        [0.16, 0.16],
      ].map(([x, z]) => (
        <BoxMesh
          key={`${x}-${z}`}
          args={[0.05, 0.45, 0.05]}
          position={[x, 0.22, z]}
          color="#555f66"
        />
      ))}
    </group>
  )
}

function Table({ position, size = [1.6, 0.8], color = '#9a7448' }) {
  const [w, d] = size
  return (
    <group position={position}>
      <BoxMesh args={[w, 0.08, d]} position={[0, 0.72, 0]} color={color} />
      {[
        [-w / 2 + 0.1, -d / 2 + 0.1],
        [w / 2 - 0.1, -d / 2 + 0.1],
        [-w / 2 + 0.1, d / 2 - 0.1],
        [w / 2 - 0.1, d / 2 - 0.1],
      ].map(([x, z]) => (
        <BoxMesh key={`${x}-${z}`} args={[0.06, 0.72, 0.06]} position={[x, 0.36, z]} color="#6f5435" />
      ))}
    </group>
  )
}

function LivingFurniture({ w, d }) {
  const sofaWidth = Math.min(w * 0.55, 3)
  const sofaZ = d * 0.22
  return (
    <group>
      <BoxMesh
        args={[Math.min(w * 0.72, 3.8), 0.02, Math.min(d * 0.48, 2.6)]}
        position={[0, 0.02, -0.1]}
        color="#d8c8ae"
      />
      <BoxMesh args={[sofaWidth, 0.4, 0.85]} position={[0, 0.22, sofaZ]} color="#6f7f89" />
      <BoxMesh args={[sofaWidth, 0.5, 0.16]} position={[0, 0.62, sofaZ + 0.36]} color="#5f6f79" />
      <BoxMesh args={[0.16, 0.55, 0.85]} position={[-sofaWidth / 2, 0.42, sofaZ]} color="#5f6f79" />
      <BoxMesh args={[0.16, 0.55, 0.85]} position={[sofaWidth / 2, 0.42, sofaZ]} color="#5f6f79" />
      <BoxMesh args={[0.38, 0.16, 0.34]} position={[-0.7, 0.5, sofaZ - 0.1]} color="#e9b44c" />
      <BoxMesh args={[0.38, 0.16, 0.34]} position={[0.7, 0.5, sofaZ - 0.1]} color="#cbd9e6" />
      <BoxMesh args={[1.5, 0.08, 0.8]} position={[0, 0.34, sofaZ - 1.2]} color="#8a6742" />
      <BoxMesh args={[1.53, 0.34, 0.1]} position={[0, 0.18, sofaZ - 1.2]} color="#6f5435" />
      <BoxMesh
        args={[Math.min(w * 0.45, 2.2), 0.4, 0.36]}
        position={[0, 0.2, -d * 0.39]}
        color="#8a6742"
      />
      <BoxMesh
        args={[Math.min(w * 0.36, 1.7), 0.82, 0.06]}
        position={[0, 0.84, -d * 0.39]}
        color="#16232d"
      />
      <Plant position={[-w * 0.36, 0.02, -d * 0.32]} scale={1.05} />
      <Plant position={[w * 0.36, 0.02, sofaZ + 0.15]} scale={0.85} />
    </group>
  )
}

function BedroomFurniture({ w, d }) {
  const bedW = Math.min(w * 0.56, 2.05)
  const bedD = Math.min(d * 0.6, 2.2)
  const bedZ = d / 2 - bedD / 2 - 0.12
  return (
    <group>
      <BoxMesh args={[Math.min(w * 0.62, 2.6), 0.02, Math.min(d * 0.5, 2.4)]} position={[0, 0.02, 0.1]} color="#cdbca6" />
      <BoxMesh args={[bedW, 0.34, bedD]} position={[0, 0.27, bedZ]} color="#efe6d8" />
      <BoxMesh args={[bedW, 0.12, bedD * 0.66]} position={[0, 0.46, bedZ + bedD * 0.12]} color="#b7c9c2" />
      <BoxMesh args={[bedW, 0.62, 0.14]} position={[0, 0.5, bedZ + bedD / 2 + 0.04]} color="#8a6742" />
      <BoxMesh args={[bedW * 0.36, 0.12, 0.34]} position={[-bedW * 0.24, 0.5, bedZ + bedD * 0.32]} color="#fbf8f1" />
      <BoxMesh args={[bedW * 0.36, 0.12, 0.34]} position={[bedW * 0.24, 0.5, bedZ + bedD * 0.32]} color="#fbf8f1" />
      {[-1, 1].map((side) => (
        <group key={side}>
          <BoxMesh
            args={[0.42, 0.44, 0.38]}
            position={[side * (bedW / 2 + 0.32), 0.28, bedZ + bedD / 2 - 0.2]}
            color="#9a7448"
          />
          <BoxMesh
            args={[0.2, 0.16, 0.2]}
            position={[side * (bedW / 2 + 0.32), 0.58, bedZ + bedD / 2 - 0.2]}
            color="#f2c14e"
            emissive="#f2c14e"
            emissiveIntensity={0.2}
          />
        </group>
      ))}
      <BoxMesh
        args={[0.55, 1.7, Math.min(d * 0.45, 1.7)]}
        position={[-w / 2 + 0.38, 0.9, -0.2]}
        color="#c6b49a"
      />
      <BoxMesh
        args={[0.02, 1.5, Math.min(d * 0.4, 1.4)]}
        position={[-w / 2 + 0.67, 0.95, -0.2]}
        color="#e3d6c3"
      />
      <Plant position={[w * 0.36, 0.02, -d * 0.32]} scale={0.8} />
    </group>
  )
}

function KitchenFurniture({ w, d, name = '' }) {
  const dining = name.toLowerCase().includes('dining') || w * d > 20
  return (
    <group>
      <BoxMesh
        args={[Math.min(w * 0.82, 3.6), 0.86, 0.58]}
        position={[0, 0.43, -d / 2 + 0.42]}
        color="#9aa9ab"
      />
      <BoxMesh
        args={[Math.min(w * 0.82, 3.6), 0.06, 0.62]}
        position={[0, 0.89, -d / 2 + 0.42]}
        color="#eceff0"
      />
      <BoxMesh args={[0.5, 0.5, 0.2]} position={[-w * 0.22, 0.9, -d / 2 + 0.42]} color="#4c585e" />
      <BoxMesh
        args={[0.62, 1.8, 0.62]}
        position={[w / 2 - 0.42, 0.9, -d / 2 + 0.45]}
        color="#b8c4c6"
      />
      {dining ? (
        <>
          <Table position={[0, 0, d * 0.2]} size={[Math.min(w * 0.5, 1.8), Math.min(d * 0.28, 0.9)]} />
          <Chair position={[-0.7, 0, d * 0.2 - 0.75]} rotation={[0, 0, 0]} />
          <Chair position={[0.7, 0, d * 0.2 - 0.75]} rotation={[0, 0, 0]} />
          <Chair position={[-0.7, 0, d * 0.2 + 0.75]} rotation={[0, Math.PI, 0]} />
          <Chair position={[0.7, 0, d * 0.2 + 0.75]} rotation={[0, Math.PI, 0]} />
        </>
      ) : (
        <>
          <BoxMesh args={[Math.min(w * 0.5, 1.7), 0.88, 0.72]} position={[0, 0.44, 0]} color="#8f9d9f" />
          <BoxMesh args={[Math.min(w * 0.52, 1.8), 0.06, 0.76]} position={[0, 0.9, 0]} color="#eef1f1" />
          <Chair position={[0, 0, 0.85]} rotation={[0, Math.PI, 0]} />
        </>
      )}
      <Plant position={[-w / 2 + 0.35, 0.02, d * 0.3]} scale={0.7} />
    </group>
  )
}

function BathFurniture({ w, d, name = '' }) {
  const laundry = name.toLowerCase().includes('laundry') || name.toLowerCase().includes('storage')
  return (
    <group>
      <BoxMesh
        args={[Math.min(w * 0.66, 1.5), 0.55, 0.78]}
        position={[-w * 0.08, 0.3, -d / 2 + 0.5]}
        color="#f6f8f7"
      />
      <BoxMesh
        args={[Math.min(w * 0.5, 1.2), 0.06, 0.62]}
        position={[-w * 0.08, 0.6, -d / 2 + 0.5]}
        color="#d7e8e6"
      />
      <BoxMesh args={[0.62, 0.18, 0.42]} position={[w / 2 - 0.5, 0.85, 0]} color="#f8faf9" />
      <BoxMesh args={[0.5, 0.8, 0.14]} position={[w / 2 - 0.5, 0.42, 0]} color="#eef2f1" />
      <BoxMesh args={[0.38, 0.42, 0.5]} position={[-w / 2 + 0.36, 0.24, d / 2 - 0.4]} color="#f8faf9" />
      <BoxMesh args={[0.38, 0.38, 0.16]} position={[-w / 2 + 0.36, 0.6, d / 2 - 0.24]} color="#f1f5f4" />
      {laundry ? (
        <>
          <BoxMesh args={[0.58, 0.82, 0.58]} position={[w * 0.22, 0.44, d / 2 - 0.55]} color="#dfe6e5" />
          <BoxMesh args={[0.46, 0.46, 0.04]} position={[w * 0.22, 0.5, d / 2 - 0.83]} color="#4f6470" />
          <BoxMesh args={[1.4, 1.6, 0.4]} position={[0, 0.8, -d / 2 + 0.25]} color="#d9dfdd" />
        </>
      ) : (
        <Plant position={[w * 0.34, 0.02, d * 0.3]} scale={0.55} color="#4b8d62" />
      )}
    </group>
  )
}

function DiningFurniture({ w, d }) {
  return (
    <group>
      <Table position={[0, 0, 0]} size={[Math.min(w * 0.62, 2.8), Math.min(d * 0.42, 1.2)]} />
      {[-1.1, -0.4, 0.4, 1.1].map((x) => (
        <Chair key={`a-${x}`} position={[x, 0, -0.9]} rotation={[0, 0, 0]} />
      ))}
      {[-1.1, -0.4, 0.4, 1.1].map((x) => (
        <Chair key={`b-${x}`} position={[x, 0, 0.9]} rotation={[0, Math.PI, 0]} />
      ))}
      <Plant position={[-w / 2 + 0.4, 0.02, -d / 2 + 0.4]} scale={0.8} />
    </group>
  )
}

function LoungeFurniture({ w, d }) {
  return (
    <group>
      <LivingFurniture w={w} d={d} />
      <BoxMesh args={[1.4, 0.38, 0.42]} position={[w * 0.28, 0.19, d * 0.06]} color="#7d8f99" />
      <BoxMesh args={[0.42, 0.38, 1.3]} position={[w * 0.28, 0.19, d * 0.06]} color="#7d8f99" />
    </group>
  )
}

function StudyFurniture({ w, d }) {
  return (
    <group>
      <BoxMesh args={[Math.min(w * 0.7, 2.2), 0.08, 0.72]} position={[0, 0.74, -d * 0.18]} color="#9a7448" />
      <BoxMesh args={[0.6, 0.72, 0.55]} position={[0, 0.36, -d * 0.18]} color="#7a5b39" />
      <Chair position={[0, 0, 0.18]} rotation={[0, Math.PI, 0]} />
      <BoxMesh args={[0.62, 1.7, 0.35]} position={[-w / 2 + 0.4, 0.85, -d / 2 + 0.35]} color="#b9a68b" />
      <Plant position={[w * 0.34, 0.02, d * 0.3]} scale={0.8} />
    </group>
  )
}

function LaundryFurniture({ w, d }) {
  return (
    <group>
      <BoxMesh args={[0.6, 0.82, 0.6]} position={[-0.55, 0.44, -d / 2 + 0.5]} color="#dde5e4" />
      <BoxMesh args={[0.6, 0.82, 0.6]} position={[0.55, 0.44, -d / 2 + 0.5]} color="#dde5e4" />
      <BoxMesh args={[Math.min(w * 0.7, 2.4), 0.86, 0.55]} position={[0, 0.43, d / 2 - 0.45]} color="#c7d1cf" />
      <BoxMesh args={[0.5, 0.5, 0.6]} position={[w / 2 - 0.45, 0.28, 0]} color="#b8c4c2" />
    </group>
  )
}

function OutdoorFurniture({ w, d }) {
  return (
    <group>
      <BoxMesh args={[Math.min(w * 0.5, 2.2), 0.01, Math.min(d * 0.45, 1.2)]} position={[0, 0.02, 0]} color="#b9ad96" />
      <BoxMesh args={[1.3, 0.32, 0.64]} position={[0, 0.18, 0]} color="#8d9a8f" />
      <BoxMesh args={[1.3, 0.42, 0.14]} position={[0, 0.5, d * 0.26]} color="#7d8b80" />
      <BoxMesh args={[0.42, 0.34, 0.42]} position={[-1.15, 0.2, 0]} color="#9a7448" />
      <BoxMesh args={[0.42, 0.34, 0.42]} position={[1.15, 0.2, 0]} color="#9a7448" />
      <Plant position={[-w * 0.38, 0.02, -d * 0.28]} scale={0.95} />
      <Plant position={[w * 0.38, 0.02, -d * 0.28]} scale={0.8} />
      <Plant position={[w * 0.3, 0.02, d * 0.25]} scale={0.7} />
    </group>
  )
}

function GardenFurniture({ w, d }) {
  return (
    <group>
      <BoxMesh args={[Math.min(w * 0.6, 4), 0.02, Math.min(d * 0.5, 1.6)]} position={[0, 0.02, 0]} color="#a9c59c" />
      <BoxMesh args={[1.7, 0.12, 0.5]} position={[0, 0.3, 0]} color="#9a7448" />
      <BoxMesh args={[1.7, 0.3, 0.1]} position={[0, 0.48, 0.24]} color="#8a6742" />
      <Plant position={[-w * 0.36, 0.02, -d * 0.25]} scale={1.7} color="#2f7d56" />
      <Plant position={[w * 0.34, 0.02, -d * 0.18]} scale={1.25} color="#3f8a68" />
      <Plant position={[w * 0.22, 0.02, d * 0.25]} scale={0.95} color="#2f7d56" />
      <Plant position={[-w * 0.2, 0.02, d * 0.22]} scale={0.8} color="#3f8a68" />
    </group>
  )
}

function Furniture({ room }) {
  const { kind, w, d, name } = room
  if (kind === 'living') return <LivingFurniture w={w} d={d} />
  if (kind === 'bedroom') return <BedroomFurniture w={w} d={d} />
  if (kind === 'kitchen') return <KitchenFurniture w={w} d={d} name={name} />
  if (kind === 'bath') return <BathFurniture w={w} d={d} name={name} />
  if (kind === 'dining') return <DiningFurniture w={w} d={d} />
  if (kind === 'lounge') return <LoungeFurniture w={w} d={d} />
  if (kind === 'study') return <StudyFurniture w={w} d={d} />
  if (kind === 'laundry') return <LaundryFurniture w={w} d={d} />
  if (kind === 'garden') return <GardenFurniture w={w} d={d} />
  if (kind === 'balcony' || kind === 'terrace') return <OutdoorFurniture w={w} d={d} />
  return null
}

function RoomWalls({ room, w, d, highlighted, night }) {
  const height = room.kind === 'bath' ? 0.62 : 0.52
  const thickness = 0.07
  const inset = 0.04
  const sides = [
    { position: [0, height / 2, -d / 2 + inset], size: [w - inset * 2, height, thickness] },
    { position: [0, height / 2, d / 2 - inset], size: [w - inset * 2, height, thickness] },
    { position: [-w / 2 + inset, height / 2, 0], size: [thickness, height, d - inset * 2] },
    { position: [w / 2 - inset, height / 2, 0], size: [thickness, height, d - inset * 2] },
  ]

  return (
    <>
      {sides.map((side, index) => (
        <mesh key={index} position={side.position} castShadow receiveShadow>
          <boxGeometry args={side.size} />
          <meshStandardMaterial
            color={highlighted ? '#d9f5ea' : wallColor}
            emissive={highlighted ? accent : '#000000'}
            emissiveIntensity={highlighted ? 0.12 : 0}
            roughness={0.9}
          />
        </mesh>
      ))}
    </>
  )
}

function Railings({ w, d }) {
  const height = 0.4
  const panels = [
    { position: [0, height / 2, -d / 2], size: [w, height, 0.04] },
    { position: [0, height / 2, d / 2], size: [w, height, 0.04] },
    { position: [-w / 2, height / 2, 0], size: [0.04, height, d] },
    { position: [w / 2, height / 2, 0], size: [0.04, height, d] },
  ]
  return (
    <group>
      {panels.map((panel, index) => (
        <mesh key={index} position={panel.position}>
          <boxGeometry args={panel.size} />
          <meshStandardMaterial color="#a9cfc5" transparent opacity={0.45} roughness={0.2} metalness={0.1} />
        </mesh>
      ))}
      <BoxMesh args={[w, 0.04, 0.06]} position={[0, height, -d / 2]} color="#7fa79c" />
      <BoxMesh args={[w, 0.04, 0.06]} position={[0, height, d / 2]} color="#7fa79c" />
    </group>
  )
}

function Room({ room, layout, selected, hovered, onHover, onSelect, furniture, night }) {
  const centerX = room.x + room.w / 2 - layout.width / 2
  const centerZ = room.z + room.d / 2 - layout.depth / 2
  const highlighted = selected === room.id || hovered === room.id
  const outdoor = ['balcony', 'terrace', 'garden'].includes(room.kind)

  return (
    <group
      position={[centerX, 0, centerZ]}
      onPointerOver={(event) => {
        event.stopPropagation()
        onHover(room.id)
      }}
      onPointerOut={(event) => {
        event.stopPropagation()
        onHover(null)
      }}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(room.id)
      }}
    >
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[room.w - 0.06, 0.12, room.d - 0.06]} />
        <meshStandardMaterial
          color={highlighted ? '#34d3a3' : palette[room.kind] || '#e7e0d2'}
          emissive={highlighted ? accent : '#000000'}
          emissiveIntensity={highlighted ? 0.18 : 0}
          roughness={0.92}
        />
      </mesh>

      {room.kind === 'balcony' || room.kind === 'terrace' ? (
        <Railings w={room.w - 0.1} d={room.d - 0.1} night={night} />
      ) : null}

      {!outdoor ? <RoomWalls room={room} w={room.w} d={room.d} highlighted={highlighted} night={night} /> : null}

      <group position={[0, 0.08, 0]} visible={furniture}>
        <Furniture room={room} />
      </group>

      {(highlighted || selected === room.id) && (
        <Html center distanceFactor={18} position={[0, 1.7, 0]} zIndexRange={[30, 10]}>
          <div className="pointer-events-none whitespace-nowrap rounded-full bg-ink-950/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white shadow-xl ring-1 ring-white/15">
            {room.name}
          </div>
        </Html>
      )}
    </group>
  )
}

function Apartment({ layout, selected, hovered, onHover, onSelect, furniture, night }) {
  return (
    <group>
      <BoxMesh
        args={[layout.width + 0.3, 0.18, layout.depth + 0.3]}
        position={[0, -0.09, 0]}
        color="#6f7d7a"
      />
      {layout.rooms.map((room) => (
        <Room
          key={room.id}
          room={room}
          layout={layout}
          selected={selected}
          hovered={hovered}
          onHover={onHover}
          onSelect={onSelect}
          furniture={furniture}
          night={night}
        />
      ))}
    </group>
  )
}

function Building({ property, night }) {
  const floors = Math.min(property.totalFloors, 24)
  const floorHeight = 0.58
  const width = 10
  const depth = 7.6
  const selectedFloor = Math.min(Math.max(property.floor, 1), floors)
  const selectedY = (selectedFloor - 1) * floorHeight + 0.35
  const height = floors * floorHeight

  return (
    <group position={[0, 0, 0]}>
      <BoxMesh args={[26, 0.3, 22]} position={[0, -0.16, 0]} color="#0d2437" />
      <BoxMesh args={[15, 0.08, 12]} position={[0, 0.02, 0]} color="#16374a" />

      {Array.from({ length: floors }).map((_, index) => {
        const y = index * floorHeight + 0.3
        const isHome = index === selectedFloor - 1
        return (
          <group key={index} position={[0, y, 0]}>
            <BoxMesh
              args={[width, floorHeight * 0.86, depth]}
              position={[0, 0, 0]}
              color={isHome ? '#0c6147' : night ? '#142f42' : '#22485f'}
              emissive={isHome ? accent : '#000000'}
              emissiveIntensity={isHome ? 0.35 : 0}
            />
            <mesh position={[0, 0.02, depth / 2 + 0.02]}>
              <boxGeometry args={[width * 0.82, floorHeight * 0.28, 0.04]} />
              <meshStandardMaterial
                color={night ? '#f2c14e' : '#7fb7d6'}
                emissive={night ? '#f2c14e' : '#2b5876'}
                emissiveIntensity={night ? 0.85 : 0.18}
                roughness={0.3}
                metalness={0.2}
              />
            </mesh>
            {index % 3 === 0 ? (
              <BoxMesh
                args={[width * 0.56, 0.08, 0.9]}
                position={[0, floorHeight * 0.42, depth / 2 + 0.4]}
                color={isHome ? '#10b981' : '#3f6483'}
              />
            ) : null}
          </group>
        )
      })}

      <BoxMesh args={[2.4, height, 2.4]} position={[0, height / 2, 0]} color={night ? '#0b2233' : '#183b51'} />
      <BoxMesh
        args={[width + 1.2, 0.3, depth + 1.2]}
        position={[0, height + 0.25, 0]}
        color={night ? '#0d2637' : '#1d4359'}
      />
      <BoxMesh args={[0.4, 2.2, 0.4]} position={[0, height + 1.3, 0]} color="#94a9b6" />

      <BoxMesh args={[width, 0.9, 1.6]} position={[0, 0.2, depth / 2 + 0.8]} color="#0f2a3d" />
      {[-2.8, 0, 2.8].map((x, index) => (
        <mesh key={x} position={[x, 0.55, depth / 2 + 1.62]}>
          <boxGeometry args={[1.8, 0.9, 0.04]} />
          <meshStandardMaterial
            color={index === 1 ? '#f2c14e' : '#7fd3b7'}
            emissive={index === 1 ? '#f2c14e' : '#34d3a3'}
            emissiveIntensity={night ? 1.1 : 0.35}
            roughness={0.3}
          />
        </mesh>
      ))}

      {[-5.6, 5.6].map((x) =>
        [-4.4, 4.4].map((z) => (
          <Plant key={`${x}-${z}`} position={[x, 0.16, z]} scale={1.6} color="#2f7d56" />
        )),
      )}

      <Html
        center
        distanceFactor={22}
        position={[width / 2 + 1.4, selectedY + 0.2, depth / 2]}
        zIndexRange={[30, 10]}
      >
        <div className="pointer-events-none whitespace-nowrap rounded-full bg-brand-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xl ring-2 ring-white/20">
          Your home · floor {property.floor}
        </div>
      </Html>

      <Html center distanceFactor={22} position={[0, 1.7, depth / 2 + 2.6]} zIndexRange={[30, 10]}>
        <div className="pointer-events-none whitespace-nowrap rounded-full bg-ink-950/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-white ring-1 ring-white/15">
          Shops · café · lobby
        </div>
      </Html>
    </group>
  )
}

function SceneLights({ night, layout, mode }) {
  if (night) {
    return (
      <>
        <ambientLight intensity={0.22} color="#9dc7d9" />
        <directionalLight position={[9, 16, 7]} intensity={0.35} color="#9dc7d9" castShadow />
        {mode === 'apartment'
          ? layout.rooms.slice(0, 9).map((room) => (
              <pointLight
                key={room.id}
                position={[
                  room.x + room.w / 2 - layout.width / 2,
                  1.7,
                  room.z + room.d / 2 - layout.depth / 2,
                ]}
                intensity={room.kind === 'balcony' || room.kind === 'garden' ? 3 : 7}
                distance={6}
                color={room.kind === 'bath' ? '#bfe5ff' : '#ffd29a'}
              />
            ))
          : null}
      </>
    )
  }

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[10, 18, 8]} intensity={1.3} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-12, 10, -8]} intensity={0.45} color="#dfeff5" />
    </>
  )
}

export default function Apartment3D({ property }) {
  const layout = useMemo(() => getLayout(property.tour.layout), [property.tour.layout])
  const canShowBuilding = property.totalFloors > 3 && property.floor > 0
  const [mode, setMode] = useState('apartment')
  const [furniture, setFurniture] = useState(true)
  const [night, setNight] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState('living')
  const [hoveredRoom, setHoveredRoom] = useState(null)
  const [resetKey, setResetKey] = useState(0)

  const activeRoom = layout.rooms.find((room) => room.id === selectedRoom) || layout.rooms[0]
  const cameraConfig = useMemo(() => {
    if (mode === 'building') return { position: [24, 15, 28], fov: 34 }
    const span = Math.max(layout.width, layout.depth)
    return { position: [span * 1.02, span * 1.05, span * 1.22], fov: 38 }
  }, [mode, layout.width, layout.depth])
  const target = useMemo(
    () => (mode === 'building' ? [0, 5.5, 0] : [0, 0, 0]),
    [mode],
  )

  return (
    <div className={cn('tour-canvas overflow-hidden rounded-2xl', night && 'tour-canvas--night')}>
      <div className="grid lg:grid-cols-[1fr_290px]">
        <div className="relative h-[420px] sm:h-[500px]">
          <Canvas
            key={`${mode}-${resetKey}`}
            shadows
            dpr={[1, 1.7]}
            camera={cameraConfig}
            gl={{ antialias: true, alpha: true }}
          >
            <Suspense fallback={null}>
              <SceneLights night={night} layout={layout} mode={mode} />
              {mode === 'apartment' ? (
                <Apartment
                  layout={layout}
                  selected={selectedRoom}
                  hovered={hoveredRoom}
                  onHover={setHoveredRoom}
                  onSelect={setSelectedRoom}
                  furniture={furniture}
                  night={night}
                />
              ) : (
                <Building property={property} night={night} />
              )}
              <ContactShadows
                position={[0, mode === 'building' ? -0.01 : -0.2, 0]}
                opacity={night ? 0.35 : 0.5}
                scale={mode === 'building' ? 40 : 30}
                blur={2.6}
                far={12}
              />
              <OrbitControls
                makeDefault
                target={target}
                enablePan={false}
                minDistance={mode === 'building' ? 16 : 9}
                maxDistance={mode === 'building' ? 48 : 34}
                maxPolarAngle={Math.PI / 2.05}
                minPolarAngle={0.25}
              />
            </Suspense>
          </Canvas>

          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
            <div className="pointer-events-auto flex rounded-full bg-ink-950/70 p-1 ring-1 ring-white/10 backdrop-blur">
              <button
                type="button"
                onClick={() => setMode('apartment')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition',
                  mode === 'apartment'
                    ? 'bg-white text-ink-950'
                    : 'text-white/75 hover:text-white',
                )}
              >
                <House className="h-3.5 w-3.5" />
                Apartment
              </button>
              {canShowBuilding ? (
                <button
                  type="button"
                  onClick={() => setMode('building')}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition',
                    mode === 'building' ? 'bg-white text-ink-950' : 'text-white/75 hover:text-white',
                  )}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  Building
                </button>
              ) : null}
            </div>

            <div className="pointer-events-auto flex gap-1.5">
              <button
                type="button"
                onClick={() => setNight((value) => !value)}
                className="grid h-9 w-9 place-items-center rounded-full bg-ink-950/70 text-white ring-1 ring-white/10 backdrop-blur transition hover:bg-ink-900"
                aria-label={night ? 'Switch to daylight' : 'Switch to night view'}
                aria-pressed={night}
              >
                {night ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              {mode === 'apartment' ? (
                <button
                  type="button"
                  onClick={() => setFurniture((value) => !value)}
                  className={cn(
                    'grid h-9 w-9 place-items-center rounded-full ring-1 ring-white/10 backdrop-blur transition',
                    furniture
                      ? 'bg-brand-600 text-white'
                      : 'bg-ink-950/70 text-white hover:bg-ink-900',
                  )}
                  aria-label={furniture ? 'Hide furniture' : 'Show furniture'}
                  aria-pressed={furniture}
                >
                  <Armchair className="h-4 w-4" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setResetKey((value) => value + 1)}
                className="grid h-9 w-9 place-items-center rounded-full bg-ink-950/70 text-white ring-1 ring-white/10 backdrop-blur transition hover:bg-ink-900"
                aria-label="Reset camera"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
            <span className="rounded-full bg-ink-950/60 px-2.5 py-1 text-[10px] font-medium text-white/80 backdrop-blur">
              Drag to rotate · scroll to zoom
            </span>
            <span className="rounded-full bg-ink-950/60 px-2.5 py-1 text-[10px] font-medium text-white/80 backdrop-blur">
              {mode === 'building'
                ? `${property.totalFloors} floors · your floor ${property.floor}`
                : `Floor ${property.floor || 'G'} · ${layout.label}`}
            </span>
          </div>
        </div>

        <aside className="flex flex-col justify-between border-t border-white/10 bg-ink-950/60 p-4 backdrop-blur lg:border-l lg:border-t-0">
          {mode === 'apartment' ? (
            <>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-300">
                  Room explorer
                </p>
                <h4 className="mt-1 font-display text-lg font-semibold text-white">
                  {activeRoom.name}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-ink-300">{activeRoom.detail}</p>

                <div className="mt-4 grid grid-cols-2 gap-1.5">
                  {layout.rooms.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoom(room.id)}
                      onMouseEnter={() => setHoveredRoom(room.id)}
                      onMouseLeave={() => setHoveredRoom(null)}
                      className={cn(
                        'rounded-lg px-2.5 py-2 text-left text-[10px] font-medium leading-tight transition',
                        selectedRoom === room.id
                          ? 'bg-brand-600 text-white'
                          : 'bg-white/5 text-ink-200 ring-1 ring-white/5 hover:bg-white/10',
                      )}
                    >
                      {room.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-[11px] text-ink-300">
                <p className="flex items-center gap-2">
                  <View className="h-3.5 w-3.5 text-brand-300" />
                  {layout.orientation} · {layout.view}
                </p>
                <p className="flex items-center gap-2">
                  <Ruler className="h-3.5 w-3.5 text-brand-300" />
                  {layout.width} × {layout.depth} m study model
                </p>
                <p className="flex items-center gap-2">
                  <Box className="h-3.5 w-3.5 text-brand-300" />
                  {layout.rooms.length} mapped spaces · {property.area} m² listed
                </p>
                <p className="pt-1 text-[10px] leading-relaxed text-ink-400">
                  Indicative 3D model based on this unit’s floor plan. Final finishes and dimensions
                  are confirmed at handover.
                </p>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-300">
                  Building explorer
                </p>
                <h4 className="mt-1 font-display text-lg font-semibold text-white">
                  {property.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-ink-300">
                  Your unit is highlighted on floor {property.floor} of {property.totalFloors}.
                  Ground-floor shops, cafés and the lobby sit below you.
                </p>

                <dl className="mt-4 space-y-2.5 text-[11px]">
                  {[
                    ['Floor', `${property.floor} of ${property.totalFloors}`],
                    ['View', layout.view],
                    ['Elevators', property.utilities.elevator],
                    ['Parking', `${property.parking} bay${property.parking > 1 ? 's' : ''}`],
                    ['Security', property.utilities.security],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-start justify-between gap-3 border-b border-white/5 pb-2"
                    >
                      <dt className="text-ink-400">{label}</dt>
                      <dd className="text-right font-medium text-white">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-4 rounded-xl bg-brand-600/15 p-3 text-[11px] leading-relaxed text-brand-100 ring-1 ring-brand-500/20">
                Switch back to the apartment to walk the layout room by room, toggle furniture and
                check the exact floor and orientation.
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
