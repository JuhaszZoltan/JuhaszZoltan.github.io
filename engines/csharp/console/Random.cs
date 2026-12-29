namespace PracticeConsole;

/// <summary>A System.Random helyett. A magja a futásé: bemenetre várva a program elölről fut, és ugyanazokat a számokat kell kapnia.</summary>
public class Random : System.Random
{
    private static int next = 1;
    public new static Random Shared { get; private set; } = new();
    public Random() : base(next = unchecked(next * 1664525 + 1013904223)) { }
    public Random(int seed) : base(seed) { }
    public static void Restart(int seed)
    {
        next = seed;
        Shared = new Random();
    }
}
