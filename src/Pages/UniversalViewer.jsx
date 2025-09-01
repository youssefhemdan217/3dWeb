import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { FBXLoader }   from 'three/examples/jsm/loaders/FBXLoader.js';
import { GLTFLoader }  from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

/**
 * Universal 3D Viewer
 * -------------------
 * - Loads exactly one model (glb/gltf/fbx) whose URL is supplied in `src`.
 * - No UI for choosing files.
 */
const UniversalViewer = ({ src = '/model.glb' }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    /* ---------- scene / camera / renderer ---------- */
    const scene  = new THREE.Scene();
    scene.background = new THREE.Color(0x202020);

    const camera = new THREE.PerspectiveCamera(
      45,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      20000
    );
    camera.position.set(0, 1, 4);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(
      mountRef.current.clientWidth,
      mountRef.current.clientHeight
    );
    mountRef.current.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    /* ---------- lights ---------- */
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const dir = new THREE.DirectionalLight(0xffffff, 1);
    dir.position.set(5, 10, 7.5);
    scene.add(dir);

    /* ---------- loaders ---------- */
    const fbxLoader   = new FBXLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(
      'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/'
    );
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let currentRoot = null;

    /* ---------- helper fns ---------- */
    const clearScene = () => {
      if (!currentRoot) return;
      scene.remove(currentRoot);
      currentRoot.traverse(obj => {
        obj.geometry?.dispose?.();
        const mats = obj.material
          ? Array.isArray(obj.material)
            ? obj.material
            : [obj.material]
          : [];
        mats.forEach(m => m.dispose?.());
      });
      currentRoot = null;
    };

    const frameModel = root => {
      const box     = new THREE.Box3().setFromObject(root);
      const size    = box.getSize(new THREE.Vector3());
      const center  = box.getCenter(new THREE.Vector3());
      const maxDim  = Math.max(size.x, size.y, size.z);

      camera.position.copy(center).add(
        new THREE.Vector3(maxDim * 1.5, maxDim * 0.8, maxDim * 1.5)
      );
      controls.target.copy(center);
      controls.update();
    };

    const upgradeMaterials = root => {
      root.traverse(obj => {
        if (obj.isMesh) {
          const mat = obj.material;
          if (mat && mat.type === 'MeshPhongMaterial') {
            obj.material = new THREE.MeshStandardMaterial({
              map:       mat.map        || null,
              color:     mat.color      || new THREE.Color(0xcccccc),
              roughness: 0.6,
              metalness: 0.1
            });
            mat.dispose();
          }
        }
      });
    };

    const addToScene = root => {
      clearScene();
      upgradeMaterials(root);
      scene.add(root);
      currentRoot = root;
      frameModel(root);
    };

    /* ---------- load the constant model ---------- */
    (async () => {
      try {
        const ext = src.split('.').pop().toLowerCase();
        if (ext === 'fbx') {
          const obj = await fbxLoader.loadAsync(src);
          addToScene(obj);
        } else if (ext === 'gltf' || ext === 'glb') {
          const gltf = await gltfLoader.loadAsync(src);
          addToScene(gltf.scene);
        } else {
          throw new Error('Unsupported file type');
        }
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Model load failed:', err);
      }
    })();

    /* ---------- resize + render loop ---------- */
    const handleResize = () => {
      if (!mountRef.current) return;
      const { clientWidth: w, clientHeight: h } = mountRef.current;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    /* ---------- cleanup on unmount ---------- */
    return () => {
      window.removeEventListener('resize', handleResize);
      clearScene();
      renderer.dispose();
      controls.dispose();
    };
  }, [src]);

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100vh', overflow: 'hidden' }}
    />
  );
};

export default UniversalViewer;
