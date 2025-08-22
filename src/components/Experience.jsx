import { Canvas } from "@react-three/fiber"
import { Environment } from "@react-three/drei"
import Avatar from "./Avatar"

export default function Experience () {
    return (
        <>
            <Canvas>
                <Environment preset="sunset"/>
                <ambientLight intensity={0.8} color="pink"/>
                <Avatar scale={1.5} position={[0, -1.3, 3]}/>
            </Canvas>
        </>
    )
}