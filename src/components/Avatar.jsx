import { useAnimations, useGLTF } from "@react-three/drei"
import { useEffect, useRef, useState } from "react";

export default function Avatar ({...props}) {
    const ANIMATION_FADE_TIME = 0.5

    const group = useRef();
    const { scene } = useGLTF("/models/Teacher_Nanami.glb");
    const { animations } = useGLTF("/models/animations_Nanami.glb");
    const { actions, mixer } = useAnimations(animations, group);
    const [animation, setAnimation] = useState("Idle");

    useEffect(() => {
        actions[animation]
            ?.reset()
            .fadeIn(mixer.time > 0 ? ANIMATION_FADE_TIME : 0)
            .play();
        return () => {
            actions[animation]?.fadeOut(ANIMATION_FADE_TIME);
        }
    }, [animation, actions])

    return (
        <group {...props} ref={group}>
            <primitive object={scene}/>
        </group>
    )
}

useGLTF.preload("/models/Teacher_Nanami.glb");