"use client"

import React, { useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, Html, Sphere, Line, useTexture } from "@react-three/drei"
import * as THREE from "three"
import { useRouter } from "next/navigation"
import { animated, useSpring } from "@react-spring/three"

type Marker = {
  lat: number
  lon: number
  url: string
  name?: string
  buttonText?: string
  buttonImg?: string
}

const MARKERS: Marker[] = [
  {
    lat: 28.6139,
    lon: 77.2090,
    url: "/delhi",
    name: "Delhi Farm",
    buttonText: "Apples sourced here",
    buttonImg: "/assets/apple.webp",
  },
  {
    lat: 14.5995,
    lon: 120.9842,
    url: "/philippines",
    name: "Philippines Farm",
    buttonText: "Oranges sourced here",
    buttonImg: "/assets/orange.webp",
  },
  {
    lat: 40.7128,
    lon: -74.006,
    url: "/new-york",
    name: "New York Farm",
    buttonText: "Oranges sourced here",
    buttonImg: "/assets/orange.webp",
  },
]

const BASE_RADIUS = 2

function latLonToVector3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  const x = -radius * Math.sin(phi) * Math.cos(theta)
  const y = radius * Math.cos(phi)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  return new THREE.Vector3(x, y, z)
}

function MarkerPoint({ marker, globeScale }: { marker: Marker; globeScale: number }) {
  const router = useRouter()
  const [hovered, setHovered] = useState(false)

  const position = latLonToVector3(marker.lat, marker.lon, BASE_RADIUS * globeScale)

  const spring = useSpring({
    scale: hovered ? 1 : 0,
    config: { mass: 1, tension: 170, friction: 26 },
  })

  return (
    <>
      <mesh
        position={position}
        onClick={() => router.push(marker.url)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[hovered ? 0.07 : 0.05, 16, 16]} />
        <meshStandardMaterial color={hovered ? "orange" : "black"} />
      </mesh>

      {marker.name && hovered && (
        <Html position={new THREE.Vector3(position.x, position.y + 0.12, position.z)} center>
          <div
            style={{
              background: "white",
              padding: "2px 6px",
              borderRadius: "6px",
              fontSize: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
              whiteSpace: "nowrap",
            }}
          >
            {marker.name}
          </div>
        </Html>
      )}

      {marker.buttonText && marker.buttonImg && (
        <>
          <Line
            points={[position, new THREE.Vector3(position.x, position.y + 0.6, position.z)]}
            color="orange"
            lineWidth={2}
          />
          <animated.group position={new THREE.Vector3(position.x, position.y + 0.6, position.z)} scale={spring.scale}>
            <Html center>
              <div
                onClick={(e) => {
                  e.stopPropagation()
                  router.push(marker.url)
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  background: "white",
                  padding: "4px 8px",
                  borderRadius: "8px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  fontSize: "12px",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                }}
              >
                <img src={marker.buttonImg} width={24} height={24} alt="" />
                {marker.buttonText}
              </div>
            </Html>
          </animated.group>
        </>
      )}
    </>
  )
}

function RotatingGlobe() {
  const globeRef = useRef<THREE.Group>(null)
  const texture = useTexture("/assets/earth_daymap.jpg")
  const { size } = useThree()

  const globeScale = Math.min(size.width, size.height) / 800

  // Automatic rotation + inertia
  const velocity = useRef(0)
  const isDragging = useRef(false)

  useFrame((state, delta) => {
    if (globeRef.current) {
      if (!isDragging.current) {
        globeRef.current.rotation.y += velocity.current
        velocity.current *= 0.95 // gradual slowdown
      }
    }
  })

  // Drag rotation handled by OrbitControls
  return (
    <group ref={globeRef} scale={globeScale}>
      <Sphere args={[BASE_RADIUS, 128, 128]}>
        <meshStandardMaterial map={texture} roughness={0.7} metalness={0.1} />
      </Sphere>

      {MARKERS.map((marker, idx) => (
        <MarkerPoint key={idx} marker={marker} globeScale={1} />
      ))}
    </group>
  )
}

export default function GlobeThree() {
  return (
    <div style={{ width: "100%", height: "100vh", minHeight: "500px" }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <RotatingGlobe />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          rotateSpeed={0.3}
          minPolarAngle={Math.PI / 2 - 1.5}
          maxPolarAngle={Math.PI / 2 + 1.5}
        />
      </Canvas>
    </div>
  )
}