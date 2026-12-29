using System.Diagnostics.CodeAnalysis;
using System.Text;

namespace PracticeConsole;

/// <summary>A program több bemenetet kért, mint amennyi eddig van.</summary>
public sealed class NeedInputException : Exception;
public sealed class TooMuchOutputException : Exception;

/// <summary>A kiírt szöveg színenként, a begépelt sorokkal, sorrendben.</summary>
public static class Screen
{
    private const int MaxOutput = 60_000;
    public static readonly List<(string Kind, StringBuilder Text)> Parts = [];
    public static string[] Inputs = [];
    public static int Used;
    public static bool NeedInput, TooMuch, Closed;
    private static int size, ignored;

    public static void Reset(string[] inputs)
    {
        Parts.Clear();
        (Inputs, Used, NeedInput, TooMuch, Closed, size, ignored) = (inputs, 0, false, false, false, 0, 0);
        Console.ResetColor();
    }
    public static void Write(string text)
    {
        // Ha a program elkapja a leállító kivételt, a további kiírása már nem számít.
        if (Closed) Escape();
        if (Closed || text.Length == 0) return;
        Add(Console.Kind, text);
        if ((size += text.Length) > MaxOutput) { Closed = TooMuch = true; throw new TooMuchOutputException(); }
    }
    /// <summary>Ha a program egy ciklusban újra meg újra elkapja a leállító kivételt, magától sosem érne véget.</summary>
    private static void Escape()
    {
        if (++ignored > 200) Environment.Exit(0);
    }
    private static void Add(string kind, string text)
    {
        if (Parts.Count > 0 && Parts[^1].Kind == kind) Parts[^1].Text.Append(text);
        else Parts.Add((kind, new StringBuilder(text)));
    }
    public static string ReadLine()
    {
        if (Closed) Escape();
        if (Closed || Used >= Inputs.Length) { NeedInput |= !Closed; Closed = true; throw new NeedInputException(); }
        string line = Inputs[Used++];
        Add("input", line + "\n");
        return line;
    }
}

internal static class Text
{
    public static string Of(Action<StringWriter> write)
    {
        var writer = new StringWriter();
        write(writer);
        return writer.ToString();
    }
}

internal sealed class ScreenWriter : TextWriter
{
    public override Encoding Encoding => Encoding.UTF8;
    public ScreenWriter() => NewLine = "\n";
    public override void Write(char value) => Screen.Write(value.ToString());
    public override void Write(string? value) => Screen.Write(value ?? "");
    public override void Write(char[] buffer, int index, int count) => Screen.Write(new string(buffer, index, count));
}
internal sealed class ScreenReader : TextReader
{
    public override string? ReadLine() => Screen.ReadLine();
    public override int Read() => throw new PlatformNotSupportedException("A Console.Read() itt nem használható, a Console.ReadLine() igen.");
}

/// <summary>A System.Console helyett: a böngészőben az eredetinek a színei, a ReadLine és a ReadKey nem működik.</summary>
public static class Console
{
    public static TextWriter Out { get; private set; } = new ScreenWriter();
    public static TextWriter Error => Out;
    public static TextReader In { get; } = new ScreenReader();
    public static ConsoleColor ForegroundColor { get; set; } = ConsoleColor.Gray;
    public static ConsoleColor BackgroundColor { get; set; } = ConsoleColor.Black;
    public static Encoding OutputEncoding { get; set; } = Encoding.UTF8;
    public static Encoding InputEncoding { get; set; } = Encoding.UTF8;
    public static string Title { get; set; } = "";
    public static bool CursorVisible { get; set; } = true;
    public static int WindowWidth { get; set; } = 80;
    public static int WindowHeight { get; set; } = 25;
    public static bool KeyAvailable => false;
    internal static string Kind => ForegroundColor is ConsoleColor.Gray or ConsoleColor.White ? "out" : ForegroundColor.ToString().Replace("Dark", "").ToLowerInvariant();

    public static void ResetColor() => (ForegroundColor, BackgroundColor) = (ConsoleColor.Gray, ConsoleColor.Black);
    public static void SetOut(TextWriter writer) => Out = writer;
    public static void Clear() { }
    public static void Beep() { }
    public static void Beep(int frequency, int duration) { }
    public static string? ReadLine() => Screen.ReadLine();
    /// <summary>A program végi „nyomj meg egy gombot” ne akadjon el: Enternek vesszük.</summary>
    public static ConsoleKeyInfo ReadKey(bool intercept = false) => new('\r', ConsoleKey.Enter, false, false, false);
    public static void SetCursorPosition(int left, int top) => throw new PlatformNotSupportedException("A kurzor mozgatása itt nem működik. Ezt a programot a Visual Studióban próbáld ki.");

    public static void WriteLine() => Screen.Write("\n");
    public static void Write(bool value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(bool value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(char value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(char value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(char[]? value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(char[]? value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(decimal value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(decimal value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(double value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(double value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(float value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(float value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(int value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(int value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(uint value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(uint value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(long value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(long value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(ulong value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(ulong value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(object? value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(object? value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write(string? value) => Screen.Write(Text.Of(w => w.Write(value)));
    public static void WriteLine(string? value) => Screen.Write(Text.Of(w => w.Write(value)) + "\n");
    public static void Write([StringSyntax(StringSyntaxAttribute.CompositeFormat)] string format, params object?[]? arg) => Screen.Write(string.Format(format, arg ?? [null]));
    public static void WriteLine([StringSyntax(StringSyntaxAttribute.CompositeFormat)] string format, params object?[]? arg) => Screen.Write(string.Format(format, arg ?? [null]) + "\n");
}
