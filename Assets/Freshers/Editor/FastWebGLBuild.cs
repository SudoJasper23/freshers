using System;
using System.IO;
using System.Reflection;
using UnityEditor;
using UnityEditor.Build;
using UnityEditor.Build.Reporting;
using UnityEngine;

namespace Freshers.EditorTools
{
    /// <summary>
    /// Menu: Freshers > Build WebGL (fast playtest).
    /// Same output folder as Build WebGL (Builds/WebGL, ready to zip for itch.io),
    /// Gzip-compressed with decompression fallback so it downloads ~3x smaller and still works on any host,
    /// but tuned for build speed instead of runtime speed so a laptop can finish in
    /// minutes instead of an hour:
    ///   - WebGL code optimisation: "Shorter build time" (skips the slow wasm-opt/LTO pass)
    ///   - IL2CPP code generation: "Faster (smaller) builds"
    /// The speed settings are left on afterwards on purpose: switching them back and forth
    /// throws away Unity's compile cache and makes every build a full (hour-long) rebuild.
    /// The first fast build after a switch is still slow; later ones reuse the cache.
    /// For the public demo, use Freshers > Use release WebGL settings, then Build WebGL.
    /// </summary>
    public static class FastWebGLBuild
    {
        const string ScenePath = "Assets/Freshers/Scenes/Campus_Greybox.unity";
        const string OutputDir = "Builds/WebGL";

        [MenuItem("Freshers/Build WebGL (fast playtest)", priority = 11)]
        public static void Build()
        {
            if (!File.Exists(ScenePath))
            {
                Debug.LogError("[Freshers] " + ScenePath + " not found. Run Freshers > Build Greybox Campus first.");
                return;
            }

            if (EditorUserBuildSettings.activeBuildTarget != BuildTarget.WebGL &&
                !EditorUserBuildSettings.SwitchActiveBuildTarget(BuildTargetGroup.WebGL, BuildTarget.WebGL))
            {
                Debug.LogError("[Freshers] Could not switch to WebGL. Install \"WebGL Build Support\" in Unity Hub.");
                return;
            }

            var oldCompression = PlayerSettings.WebGL.compressionFormat;
            bool oldFallback = PlayerSettings.WebGL.decompressionFallback;

            var started = DateTime.Now;
            try
            {
                ApplyFastSettings();
                // Gzip + fallback: the loader unpacks it in the browser if the host doesn't send
                // Content-Encoding headers (itch.io, a zip, a plain file server all work).
                PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Gzip;
                PlayerSettings.WebGL.decompressionFallback = true;
                // Start clean so old uncompressed files don't end up in the zip.
                if (Directory.Exists(OutputDir)) Directory.Delete(OutputDir, true);

                var report = BuildPipeline.BuildPlayer(new BuildPlayerOptions
                {
                    scenes = new[] { ScenePath },
                    locationPathName = OutputDir,
                    target = BuildTarget.WebGL,
                    targetGroup = BuildTargetGroup.WebGL,
                    options = BuildOptions.None,
                });

                double minutes = (DateTime.Now - started).TotalMinutes;
                if (report.summary.result == BuildResult.Succeeded)
                    Debug.Log($"[Freshers] Fast WebGL build succeeded in {minutes:0.0} min: {OutputDir} ({report.summary.totalSize} bytes).");
                else
                    Debug.LogError("[Freshers] Fast WebGL build failed: " + report.summary.result);
            }
            finally
            {
                PlayerSettings.WebGL.compressionFormat = oldCompression;
                PlayerSettings.WebGL.decompressionFallback = oldFallback;
            }
        }

        static void ApplyFastSettings()
        {
            PlayerSettings.SetIl2CppCodeGeneration(NamedBuildTarget.WebGL, Il2CppCodeGeneration.OptimizeSize);
            SetWasmOptimization("BuildTimes");
        }

        /// <summary>Puts WebGL back to full optimisation (slow build, fastest game) for the public demo.</summary>
        [MenuItem("Freshers/Use release WebGL settings", priority = 12)]
        public static void UseReleaseSettings()
        {
            PlayerSettings.SetIl2CppCodeGeneration(NamedBuildTarget.WebGL, Il2CppCodeGeneration.OptimizeSpeed);
            SetWasmOptimization("RuntimeSpeedLTO");
            Debug.Log("[Freshers] Release WebGL settings on. Next build will be a full (slow) rebuild.");
        }

        // UnityEditor.WebGL.UserBuildSettings lives in the WebGL module's editor assembly,
        // which only exists when WebGL support is installed, so it's reached by reflection
        // to keep this script compiling on any machine.
        static PropertyInfo WasmOptimizationProperty()
        {
            var t = Type.GetType("UnityEditor.WebGL.UserBuildSettings, UnityEditor.WebGL.Extensions", false);
            if (t == null)
            {
                // Fallback in case the module's assembly name changes between Unity versions.
#pragma warning disable UAC0005
                foreach (var asm in AppDomain.CurrentDomain.GetAssemblies())
#pragma warning restore UAC0005
                {
                    t = asm.GetType("UnityEditor.WebGL.UserBuildSettings", false);
                    if (t != null) break;
                }
            }
            return t != null ? t.GetProperty("codeOptimization", BindingFlags.Public | BindingFlags.Static) : null;
        }

        static void SetWasmOptimization(string value)
        {
            var p = WasmOptimizationProperty();
            if (p == null)
            {
                Debug.LogWarning("[Freshers] WebGL code optimisation setting not found; building with current settings.");
                return;
            }
            try
            {
                p.SetValue(null, Enum.Parse(p.PropertyType, value));
                Debug.Log("[Freshers] WebGL code optimisation set to " + value);
            }
            catch (Exception e) { Debug.LogWarning("[Freshers] Couldn't set WebGL code optimisation to " + value + ": " + e.Message); }
        }
    }
}
