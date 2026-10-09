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
    /// Same output as Build WebGL (Builds/WebGL, no compression, ready for itch.io),
    /// but tuned for build speed instead of runtime speed so a laptop can finish in
    /// minutes instead of an hour:
    ///   - WebGL code optimisation: "Shorter build time" (skips the slow wasm-opt/LTO pass)
    ///   - IL2CPP code generation: "Faster (smaller) builds"
    /// The previous settings are put back afterwards, so the release build is untouched.
    /// Use Build WebGL (Umar's, full optimisation) for the public demo.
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

            var target = NamedBuildTarget.WebGL;
            var oldCodeGen = PlayerSettings.GetIl2CppCodeGeneration(target);
            var oldCompression = PlayerSettings.WebGL.compressionFormat;
            object oldWasmOpt = GetWasmOptimization();

            var started = DateTime.Now;
            try
            {
                PlayerSettings.SetIl2CppCodeGeneration(target, Il2CppCodeGeneration.OptimizeSize);
                PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Disabled;
                SetWasmOptimization("BuildTimes");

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
                PlayerSettings.SetIl2CppCodeGeneration(target, oldCodeGen);
                PlayerSettings.WebGL.compressionFormat = oldCompression;
                if (oldWasmOpt != null) SetWasmOptimization(oldWasmOpt.ToString());
            }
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

        static object GetWasmOptimization()
        {
            var p = WasmOptimizationProperty();
            return p != null ? p.GetValue(null) : null;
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
