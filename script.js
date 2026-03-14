// --- AI CHARACTER LOGIC ---
BABYLON.SceneLoader.ImportMesh("", "https://rawcdn.githack.com/BabylonJS/Babylon.js/a4d0b74099cd9b4a2a15e705ff17e036a188c0ee/Playground/scenes/", "dummy3.babylon", scene, function (meshes, ps, skeletons) {
    const ai = meshes[0];
    const aiSkeleton = skeletons[0];
    ai.position = new BABYLON.Vector3(5, 0, 5); // Start at a different spot

    // Distinct AI Aura (Purple)
    const aiAura = new BABYLON.PointLight("aiAura", new BABYLON.Vector3(0, 1.2, 0), scene);
    aiAura.parent = ai;
    aiAura.diffuse = new BABYLON.Color3(0.5, 0, 1);
    aiAura.intensity = 1.5;

    // AI Animation Setup
    const aiWalk = scene.beginWeightedAnimation(aiSkeleton, aiSkeleton.getAnimationRange("YBot_Walk").from, aiSkeleton.getAnimationRange("YBot_Walk").to, 0, true);
    const aiIdle = scene.beginWeightedAnimation(aiSkeleton, aiSkeleton.getAnimationRange("YBot_Idle").from, aiSkeleton.getAnimationRange("YBot_Idle").to, 1, true);

    let aiState = "idling"; // "idling" or "walking"
    let aiTimer = 0;
    let aiTargetAngle = Math.random() * Math.PI * 2;

    scene.onBeforeRenderObservable.add(() => {
        aiTimer -= engine.getDeltaTime();

        if (aiTimer <= 0) {
            // Switch state every 2-5 seconds
            aiState = Math.random() > 0.4 ? "walking" : "idling";
            aiTimer = Math.random() * 3000 + 2000;
            aiTargetAngle = Math.random() * Math.PI * 2; // Pick a new random direction
        }

        if (aiState === "walking") {
            // Smoothly rotate toward random direction
            ai.rotation.y = BABYLON.Scalar.LerpAngle(ai.rotation.y, aiTargetAngle, 0.03);
            
            // Move forward based on current rotation
            const moveVec = new BABYLON.Vector3(Math.sin(ai.rotation.y), 0, Math.cos(ai.rotation.y));
            ai.position.addInPlace(moveVec.scale(0.05));

            // Blend animations
            aiWalk.weight = BABYLON.Scalar.Lerp(aiWalk.weight, 1, 0.1);
            aiIdle.weight = BABYLON.Scalar.Lerp(aiIdle.weight, 0, 0.1);
        } else {
            aiWalk.weight = BABYLON.Scalar.Lerp(aiWalk.weight, 0, 0.1);
            aiIdle.weight = BABYLON.Scalar.Lerp(aiIdle.weight, 1, 0.1);
        }
    });
});