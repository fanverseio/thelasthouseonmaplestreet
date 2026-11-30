import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { PerspectiveCamera } from 'three';
import { mobileVerticalFov } from '../game/mobile-mode.ts';
import { exteriorColliders, HOME_SPAWN } from '../content/world/exterior-layout.ts';
import { getCheckpoint } from '../game/checkpoints.ts';
import { INTERIOR_SPAWN, interiorColliders } from '../content/world/interior-layout.ts';
import { SPELL_FOR_KEY, type InputController } from '../game/input.ts';
import { createPlayerBody, EYE_HEIGHT, faceFront, FixedStepper, MOUSE_SENSITIVITY, stepPlayer } from '../game/player.ts';
import type { SkipHold } from '../game/skip-hold.ts';
import type { SpellContext, SpellSystem } from '../game/spells.ts';
import type { WorldRuntime } from '../game/world-runtime.ts';
import { preloadLastHouse } from '../services/scene-loader.ts';
import { gameStore, settingsStore } from '../store/index.ts';

/**
 * Runs the fixed 60 Hz player step from useFrame and moves the camera. View only:
 * the movement rules live in game/player.ts. The simulation (player, world runtime timers, sequences)
 * halts unless the phase is `playing`, so it freezes while the locket or an overlay is open.
 */
function startBody() {
  const cp = getCheckpoint(gameStore.getState().game.checkpointId);
  const at = cp.spawn; // every checkpoint has its own spawn, in its own scene's coordinates
  return createPlayerBody(at.x, at.z, at.yaw);
}

export function PlayerRig({ input, runtime, onOpenLocket, onQuietPress, skipHold, spells, spellContext }: { input: InputController; runtime: WorldRuntime; onOpenLocket: () => void; onQuietPress?: () => void; skipHold?: SkipHold; spells?: SpellSystem; spellContext?: () => SpellContext }) {
  // Start at the current checkpoint's spawn (New Game: the home start; dev shortcuts: later ones).
  const body = useRef(startBody());
  const stepper = useMemo(() => new FixedStepper(), []);
  const camera = useThree((s) => s.camera);
  const lastScene = useRef(gameStore.getState().game.scene);
  const lastRespawns = useRef(gameStore.getState().player.respawns);

  useFrame((_, delta) => {
    const { phase, scene } = gameStore.getState().game;
    if (scene !== lastScene.current) {
      // Entering another scene puts Elena at its spawn point.
      lastScene.current = scene;
      spells?.reset(); // projectiles do not cross scenes
      const spawn = scene === 'last_house' ? INTERIOR_SPAWN : HOME_SPAWN;
      body.current = createPlayerBody(spawn.x, spawn.z, spawn.yaw);
    }
    const { respawns } = gameStore.getState().player;
    if (respawns !== lastRespawns.current) {
      // Death: snap the body to the checkpoint spawn (the store's own pos may already be overwritten by the body sync below).
      lastRespawns.current = respawns;
      spells?.reset();
      const at = getCheckpoint(gameStore.getState().game.checkpointId).spawn;
      body.current = createPlayerBody(at.x, at.z, at.yaw);
    }
    if (scene === 'exterior' && body.current.x < -50) void preloadLastHouse(); // beat 7: preload in the lane
    const settings = settingsStore.getState();
    const cam = camera as PerspectiveCamera;
    // Phones: cap the horizontal view so a 20:9 screen is not stretched thin (desktop keeps the setting).
    const fov = document.documentElement.dataset.mobile === 'true' ? mobileVerticalFov(settings.fieldOfView, cam.aspect) : settings.fieldOfView;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    if (phase === 'playing') {
      const flags = gameStore.getState().progress.flags;
      const colliders = scene === 'last_house' ? interiorColliders(flags) : exteriorColliders(flags);
      const sensitivity = MOUSE_SENSITIVITY * settings.mouseSensitivity * (settings.invertY ? -1 : 1);
      // E and T are one-frame edges: handle them once per frame, before the fixed steps.
      const pose = () => ({ x: body.current.x, z: body.current.z, yaw: body.current.yaw });
      if (input.state.faceFrontPressed) faceFront(body.current);
      if (input.state.cyclePressed) runtime.cycleAction();
      if (input.state.spellPressed) gameStore.getState().selectSpell(SPELL_FOR_KEY[input.state.spellPressed]);
      runtime.setHeld(input.state.interactDown); // hold-E interactions (the ritual anchors) read this
      if (input.state.interactPressed) runtime.interact(pose());
      if (input.state.quietPressed) onQuietPress?.(); // M: Quiet Angel
      const opening = input.state.locketPressed && runtime.canOpenLocket();
      input.consumeKeyEdges(); // handled: a frame with no fixed step must not fire them again
      if (opening) onOpenLocket(); // the phase changes now, so this frame runs no steps
      // Look deltas are applied by the first step of a frame only; edges clear after any step ran.
      let steps = 0;
      stepper.advance(opening ? 0 : delta, (dt) => {
        input.tick(dt * 1000);
        runtime.setHeld(input.state.interactDown);
        skipHold?.feed(input.state.interactHeldMs); // hold E 1 s skips a skippable cinematic
        // A playing cinematic clip holds the player in place; the world still ticks.
        // Elena lies still while the death fade runs (HP 0 until the respawn).
        const dead = gameStore.getState().player.hp <= 0;
        if (!dead && !runtime.video && runtime.sequences.policy.control !== 'limited') stepPlayer(body.current, input.state, dt, { colliders, sensitivity });
        runtime.tick(dt, pose());
        if (spells && spellContext && !dead) {
          spells.step(dt, input.state, { x: body.current.x, y: EYE_HEIGHT, z: body.current.z, yaw: body.current.yaw, pitch: body.current.pitch }, spellContext());
          // The one-frame LMB edges must reach only one step, even when a frame runs several.
          input.state.lmbTap = false;
          input.state.lmbReleased = false;
        }
        input.state.lookDX = 0;
        input.state.lookDY = 0;
        steps++;
      });
      if (steps > 0) input.endFrame();
    } else {
      stepper.reset();
      input.endFrame();
    }
    const b = body.current;
    cam.position.set(b.x, EYE_HEIGHT, b.z);
    cam.rotation.set(b.pitch, b.yaw, 0, 'YXZ');
    const p = gameStore.getState().player;
    if (p.pos[0] !== b.x || p.pos[2] !== b.z || p.yaw !== b.yaw || p.pitch !== b.pitch) {
      gameStore.setState({ player: { ...p, pos: [b.x, 0, b.z], yaw: b.yaw, pitch: b.pitch } });
    }
  });

  return null;
}
