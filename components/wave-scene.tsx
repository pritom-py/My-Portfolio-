'use client'

import {Canvas, useFrame, useThree} from '@react-three/fiber'
import {Component, useEffect, useMemo, useRef, type ReactNode} from 'react'
import {AdditiveBlending, Vector2, Vector3, type ShaderMaterial} from 'three'

const vertex = `
  uniform float uTime;
  uniform float uDensity;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    vec2 peak = vec2((p.x - 3.8) * .43, (p.z + .9) * .57); float ridge = 4.45 * exp(-dot(peak,peak));
    float height = ridge + sin(p.x * .96 + p.z * .42 + uTime * .72) * .62
      + cos(p.z * 1.22 - p.x * .48 - uTime * .53) * .46
      + sin(p.x * .54 + p.z * .8 + uTime * .5) * .33;
    bool ambient = position.y > 0.;
    p.y = ambient ? position.y + .18 * sin(uTime * .55 + p.x) : height;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    float glow = clamp((height + .45) / 4.1, 0., 1.);
    gl_PointSize = clamp((23. + glow * 11.) / -mv.z * uDensity, 1., 4.2);
    vColor = mix(vec3(.015,.52,.37), vec3(.31,1.,.77), glow);
    vAlpha = (.25 + glow * .72) * (1. - smoothstep(.74,1.,abs(p.x)/8.))
      * (1. - smoothstep(.72,1.,abs(p.z)/4.5));
    if (ambient) { gl_PointSize = 1.7 * uDensity; vAlpha = .17 + .12 * sin(p.x + uTime * .4); }
  }
`
const fragment = `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float radius = length(gl_PointCoord - vec2(.5));
    float edge = 1. - smoothstep(.1,.5,radius);
    gl_FragColor = vec4(vColor, edge * vAlpha);
  }
`
const grids = [[72,36],[120,50],[168,72],[240,100]] as const

function Surface({quality, active}: {quality:number; active:boolean}) {
  const {gl} = useThree()
  const positions = useMemo(() => {
    const [columns, rows] = grids[quality]
    const result = new Float32Array((columns * rows + 36) * 3)
    for (let z = 0; z < rows; z++) {
      for (let x = 0; x < columns; x++) {
        const offset = (z * columns + x) * 3
        result[offset] = x / (columns - 1) * 16 - 8
        result[offset + 2] = z / (rows - 1) * 9 - 4.5
      }
    }
    for (let index = 0; index < 36; index++) {
      const offset = (columns * rows + index) * 3
      result[offset] = (index * .618034 % 1) * 14 - 7
      result[offset + 1] = .8 + (index * .754878 % 1) * 3.8
      result[offset + 2] = (index * .56984 % 1) * 8 - 4
    }
    return result
  }, [quality])
  const uniforms = useMemo(() => ({uTime:{value:1.4},uDensity:{value:1}}), [])
  const material = useRef<ShaderMaterial>(null)
  const destination = useMemo(() => new Vector3(), [])
  const pointer = useMemo(() => new Vector2(), [])

  useEffect(() => {
    const frame = gl.domElement.closest('.wave')
    if (!frame) return
    function move(event: Event) {
      const mouse = event as PointerEvent
      if (mouse.pointerType !== 'mouse' || !frame) return
      const rect = frame.getBoundingClientRect()
      pointer.set((mouse.clientX - rect.x) / rect.width - .5, (mouse.clientY - rect.y) / rect.height - .5)
    }
    function reset() {pointer.set(0,0)}
    frame.addEventListener('pointermove', move)
    frame.addEventListener('pointerleave', reset)
    return () => {frame.removeEventListener('pointermove', move);frame.removeEventListener('pointerleave', reset)}
  }, [gl,pointer])
  useFrame((state, delta) => {
    const values = material.current?.uniforms
    if (!values) return
    values.uDensity.value = state.viewport.dpr
    if (active) values.uTime.value += Math.min(Math.max(delta,0),.05)
    state.camera.position.lerp(destination.set(3 + pointer.x * .55, 5.8 + pointer.y * .34, 12.8),.055)
    state.camera.lookAt(0,.65,0)
  })
  return <points frustumCulled={false}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry>
    <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} transparent depthWrite={false} blending={AdditiveBlending}/>
  </points>
}

class RendererBoundary extends Component<{children:ReactNode; onFailure:()=>void},{failed:boolean}> {
  state = {failed:false}
  static getDerivedStateFromError() {return {failed:true}}
  componentDidCatch() {this.props.onFailure()}
  render() {return this.state.failed ? null : this.props.children}
}

export default function WaveScene({active,quality,onReady,onFailure}: {
  active:boolean; quality:number; onReady:()=>void; onFailure:()=>void
}) {
  return <RendererBoundary onFailure={onFailure}>
    <Canvas
      frameloop={active ? 'always' : 'demand'}
      dpr={[1,quality >= 2 ? 1.5 : 1.15]}
      camera={{position:[3,5.8,12.8],fov:43,near:.1,far:60}}
      gl={{alpha:true,antialias:false,powerPreference:'low-power'}}

      onCreated={({gl}) => {
        gl.domElement.addEventListener('webglcontextlost',onFailure,{once:true})
        onReady()
      }}
    >
      <Surface quality={quality} active={active}/>
    </Canvas>
  </RendererBoundary>
}