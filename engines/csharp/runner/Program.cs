using System.Diagnostics;
using System.Globalization;
using System.Reflection;
using System.Reflection.Metadata;
using System.Reflection.Metadata.Ecma335;
using System.Runtime.InteropServices.JavaScript;
using System.Runtime.Versioning;
using System.Text;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.Emit;
using PracticeConsole;

[assembly: SupportedOSPlatform("browser")]

/// <summary>A diák C#-programjának fordítása és futtatása a böngészőben. A JavaScript oldala: csharp.worker.js.</summary>
public static partial class Engine
{
    private const string Folder = "/work";
    private static readonly List<MetadataReference> references = [];
    private static readonly CSharpParseOptions parsing = new(LanguageVersion.CSharp14, DocumentationMode.None);
    private static readonly CSharpCompilationOptions options = new(OutputKind.ConsoleApplication, optimizationLevel: OptimizationLevel.Debug, nullableContextOptions: NullableContextOptions.Enable, concurrentBuild: false, allowUnsafe: false);
    // A Visual Studio új projektjének implicit using sorai, és a konzol, amely a lapra ír.
    private static readonly SyntaxTree usings = CSharpSyntaxTree.ParseText("""
        global using System;
        global using System.Collections.Generic;
        global using System.IO;
        global using System.Linq;
        global using System.Threading;
        global using System.Threading.Tasks;
        global using Console = PracticeConsole.Console;
        global using Random = PracticeConsole.Random;
        """, parsing, "usings.cs", Encoding.UTF8);
    private static byte[] program = [], symbols = [];
    private static CSharpCompilation? previous;

    public static void Main() { }

    /// <summary>A referenciák egy fájlban: darabszám, majd név, hossz, tartalom.</summary>
    [JSExport]
    public static void Load(byte[] pack)
    {
        typeof(TaskScheduler).GetField("s_defaultTaskScheduler", BindingFlags.Static | BindingFlags.NonPublic)!.SetValue(null, new InlineScheduler());
        using var reader = new BinaryReader(new MemoryStream(pack));
        for (int i = reader.ReadInt32(); i > 0; i--)
        {
            string name = reader.ReadString();
            references.Add(MetadataReference.CreateFromImage(reader.ReadBytes(reader.ReadInt32()), filePath: name));
        }
        CultureInfo.CurrentCulture = CultureInfo.DefaultThreadCurrentCulture = new CultureInfo("hu-HU");
        CultureInfo.CurrentUICulture = CultureInfo.DefaultThreadCurrentUICulture = CultureInfo.InvariantCulture;
        Directory.CreateDirectory(Folder);
    }

    /// <summary>Üres szöveg, ha lefordult; különben az első hiba: sor, kód, üzenet, soronként.</summary>
    [JSExport]
    public static string Compile(string source)
    {
        var tree = CSharpSyntaxTree.ParseText(source, parsing, "Program.cs", Encoding.UTF8);
        var compilation = previous is null ? CSharpCompilation.Create("Program", [usings, tree], references, options)
            : previous.ReplaceSyntaxTree(previous.SyntaxTrees[1], tree);
        previous = compilation;
        using MemoryStream code = new(), debug = new();
        var result = compilation.Emit(code, debug, options: new EmitOptions(debugInformationFormat: DebugInformationFormat.PortablePdb));
        if (result.Success)
        {
            (program, symbols) = (code.ToArray(), debug.ToArray());
            return "";
        }
        var error = result.Diagnostics.Where(d => d.Severity == DiagnosticSeverity.Error).OrderBy(d => d.Location.SourceSpan.Start).First();
        int line = error.Location.SourceTree == tree ? error.Location.GetLineSpan().StartLinePosition.Line + 1 : 0;
        return $"{line}\n{error.Id}\n{error.GetMessage(CultureInfo.InvariantCulture)}";
    }

    /// <summary>A lefordított program egy futása. A fájlok névvel és tartalommal felváltva.</summary>
    [JSExport]
    public static async Task Run(string[] inputs, string[] files, int seed)
    {
        foreach (string entry in Directory.GetFiles(Folder)) File.Delete(entry);
        Directory.SetCurrentDirectory(Folder);
        for (int i = 0; i < files.Length; i += 2) File.WriteAllText(files[i], files[i + 1]);
        Screen.Reset(inputs);
        (errorType, errorMessage, errorLine) = ("", "", 0);
        PracticeConsole.Random.Restart(seed);
        // Minden futás új példányt tölt be, így a statikus mezők is elölről indulnak.
        var assembly = Assembly.Load(program);
        try
        {
            var main = assembly.EntryPoint!;
            // Az await-es programnak a várakozás nélküli belépési pontja kell: itt egyetlen szál van.
            main = main.DeclaringType!.GetMethod("<Main>$", BindingFlags.Static | BindingFlags.NonPublic) ?? main;
            object?[] arguments = main.GetParameters().Length == 0 ? [] : [Array.Empty<string>()];
            if (main.Invoke(null, BindingFlags.DoNotWrapExceptions, null, arguments, null) is Task task) await task;
        }
        catch (NeedInputException) { }
        catch (TooMuchOutputException) { }
        catch (Exception error)
        {
            if (Screen.Closed) return;
            errorType = error.GetType().Name;
            errorMessage = error.Message;
            errorLine = LineOf(error, assembly);
        }
    }
    private static string errorType = "", errorMessage = "";
    private static int errorLine;

    /// <summary>A kivétel helye a diák programjában: a verem legfelső saját metódusának sora, a programmal együtt készült PDB alapján.</summary>
    private static int LineOf(Exception error, Assembly assembly)
    {
        using var provider = MetadataReaderProvider.FromPortablePdbStream(new MemoryStream(symbols));
        var reader = provider.GetMetadataReader();
        foreach (var frame in new StackTrace(error, false).GetFrames())
        {
            var method = frame.GetMethod();
            if (method?.Module.Assembly != assembly) continue;
            var handle = (MethodDefinitionHandle)MetadataTokens.EntityHandle(method.MetadataToken);
            var points = reader.GetMethodDebugInformation(handle).GetSequencePoints().Where(p => !p.IsHidden).ToList();
            var point = points.LastOrDefault(p => p.Offset <= Math.Max(frame.GetILOffset(), 0));
            if (point.StartLine > 0) return point.StartLine;
        }
        return 0;
    }

    [JSExport] public static string[] Parts() => [.. Screen.Parts.SelectMany(p => new[] { p.Kind, p.Text.ToString() })];
    [JSExport] public static string[] Error() => [Screen.TooMuch ? "TooMuchOutput" : errorType, errorMessage, errorLine.ToString(CultureInfo.InvariantCulture)];
    [JSExport] public static bool NeedInput() => Screen.NeedInput;
    [JSExport] public static int Used() => Screen.Used;
    [JSExport] public static string[] Files() => [.. Directory.GetFiles(Folder).Order().SelectMany(f => new[] { Path.GetFileName(f), File.ReadAllText(f) })];
}

/// <summary>A böngészőben egyetlen szál van, amely nem várhat a másikra: a Task.Run azonnal, helyben fut le. A fordítónak is ez kell.</summary>
internal sealed class InlineScheduler : TaskScheduler
{
    protected override void QueueTask(Task task) => TryExecuteTask(task);
    protected override bool TryExecuteTaskInline(Task task, bool taskWasPreviouslyQueued) => TryExecuteTask(task);
    protected override IEnumerable<Task> GetScheduledTasks() => [];
}
