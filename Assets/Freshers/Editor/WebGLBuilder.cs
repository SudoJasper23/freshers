using System.IO;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;

namespace Freshers.EditorTools
{
    /// <summary>
    /// Menu: Freshers > Build WebGL.
    /// Builds Campus_Greybox as a WebGL player into Builds/WebGL with compression
    /// disabled, so the output folder can be zipped and uploaded to itch.io as-is
    /// (no server config needed for Content-Encoding).
    /// </summary>
    public static class WebGLBuilder
    {
        const string ScenePath = "Assets/Freshers/Scenes/Campus_Greybox.unity";
        const string OutputDir = "Builds/WebGL";

        [MenuItem("Freshers/Build WebGL", priority = 10)]
        public static void Build()
        {
            if (!File.Exists(ScenePath))
            {
                Debug.LogError("[Freshers] " + ScenePath + " not found. Run Freshers > Build Greybox Campus first.");
                return;
            }

            if (EditorUserBuildSettings.activeBuildTarget != BuildTarget.WebGL)
            {
                bool switched = EditorUserBuildSettings.SwitchActiveBuildTarget(BuildTargetGroup.WebGL, BuildTarget.WebGL);
                if (!switched)
                {
                    Debug.LogError("[Freshers] Could not switch to WebGL. Install the \"WebGL Build Support\" module via Unity Hub, then try again.");
                    return;
                }
            }

            var previousFormat = PlayerSettings.WebGL.compressionFormat;
            PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Disabled;

            var buildOptions = new BuildPlayerOptions
            {
                scenes = new[] { ScenePath },
                locationPathName = OutputDir,
                target = BuildTarget.WebGL,
                targetGroup = BuildTargetGroup.WebGL,
                options = BuildOptions.None,
            };

            BuildReport report = BuildPipeline.BuildPlayer(buildOptions);
            PlayerSettings.WebGL.compressionFormat = previousFormat;

            if (report.summary.result == BuildResult.Succeeded)
                Debug.Log("[Freshers] WebGL build succeeded: " + OutputDir + " (" + report.summary.totalSize + " bytes). See docs/BUILD.md to test it and upload to itch.io.");
            else
                Debug.LogError("[Freshers] WebGL build failed: " + report.summary.result);
        }
    }
}
