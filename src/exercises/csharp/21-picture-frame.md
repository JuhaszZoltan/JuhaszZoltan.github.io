---
title: Képkeret
chapter: 8.3
level: 1
---
Írd meg a `Picture` osztályt. Két **egész** adata van: `Width` (szélesség) és `Height` (magasság), centiméterben, ezeket a konstruktor kapja meg. Két metódusa van: a `FrameLength` a kerethez szükséges léc hosszát adja vissza (a kép kerülete), az `IsLandscape` azt, hogy a kép fekvő-e, vagyis szélesebb-e, mint amilyen magas. A főprogram kész, azon ne változtass.

Minta (40 széles, 30 magas):

```text
Keretléc: 140 cm
Fekvő: igen
Elforgatva fekvő: nem
```

Amíg az osztály üres, a program nem fordul le. Ez rendben van, a te dolgod kitölteni.

## Kiindulás
```csharp
Console.Write("Szélesség (cm): ");
int width = int.Parse(Console.ReadLine());
Console.Write("Magasság (cm): ");
int height = int.Parse(Console.ReadLine());

Picture picture = new(width, height);
Picture rotated = new(height, width);
Console.WriteLine($"Keretléc: {picture.FrameLength()} cm");
Console.WriteLine($"Fekvő: {(picture.IsLandscape() ? "igen" : "nem")}");
Console.WriteLine($"Elforgatva fekvő: {(rotated.IsLandscape() ? "igen" : "nem")}");

class Picture
{
    // Ide jön a két tulajdonság, a konstruktor és a két metódus.
}
```

## Tippek
- A tulajdonság: `public int Width { get; }`. A `Height` ugyanilyen.
- A konstruktor neve az osztály neve, és nincs visszatérési típusa: `public Picture(int width, int height)`. A törzsében add értékül a két paramétert a két tulajdonságnak.
- A metódusok az objektum saját adataival számolnak, ezért nem kell paraméter: `public int FrameLength()`, `public bool IsLandscape()`.

## Megoldás
```csharp
Console.Write("Szélesség (cm): ");
int width = int.Parse(Console.ReadLine());
Console.Write("Magasság (cm): ");
int height = int.Parse(Console.ReadLine());

Picture picture = new(width, height);
Picture rotated = new(height, width);
Console.WriteLine($"Keretléc: {picture.FrameLength()} cm");
Console.WriteLine($"Fekvő: {(picture.IsLandscape() ? "igen" : "nem")}");
Console.WriteLine($"Elforgatva fekvő: {(rotated.IsLandscape() ? "igen" : "nem")}");

class Picture
{
    public int Width { get; }
    public int Height { get; }

    public Picture(int width, int height)
    {
        Width = width;
        Height = height;
    }

    public int FrameLength()
    {
        return 2 * (Width + Height);
    }

    public bool IsLandscape()
    {
        return Width > Height;
    }
}
```

## Ellenőrzés
```js
test('A minta', { inputs: [40, 30], output: `
  Keretléc: 140 cm
  Fekvő: igen
  Elforgatva fekvő: nem
` });
test('Álló kép', { inputs: [20, 50], output: `
  Keretléc: 140 cm
  Fekvő: nem
  Elforgatva fekvő: igen
` });
test('Négyzet alakú kép', { inputs: [25, 25], output: `
  Keretléc: 100 cm
  Fekvő: nem
  Elforgatva fekvő: nem
` });
```

## Tipikus hibák
A keret hossza 0, mert a konstruktor nem tette el a kapott értékeket. A törzsében ennek kell állnia: `Width = width;` és `Height = height;`.
```csharp
Console.Write("Szélesség (cm): ");
int width = int.Parse(Console.ReadLine());
Console.Write("Magasság (cm): ");
int height = int.Parse(Console.ReadLine());

Picture picture = new(width, height);
Picture rotated = new(height, width);
Console.WriteLine($"Keretléc: {picture.FrameLength()} cm");
Console.WriteLine($"Fekvő: {(picture.IsLandscape() ? "igen" : "nem")}");
Console.WriteLine($"Elforgatva fekvő: {(rotated.IsLandscape() ? "igen" : "nem")}");

class Picture
{
    public int Width { get; }
    public int Height { get; }

    public Picture(int width, int height)
    {
    }

    public int FrameLength()
    {
        return 2 * (Width + Height);
    }

    public bool IsLandscape()
    {
        return Width > Height;
    }
}
```

A keret négy oldalból áll: két szélesség és két magasság. Te csak egyet-egyet adtál össze.
```csharp
Console.Write("Szélesség (cm): ");
int width = int.Parse(Console.ReadLine());
Console.Write("Magasság (cm): ");
int height = int.Parse(Console.ReadLine());

Picture picture = new(width, height);
Picture rotated = new(height, width);
Console.WriteLine($"Keretléc: {picture.FrameLength()} cm");
Console.WriteLine($"Fekvő: {(picture.IsLandscape() ? "igen" : "nem")}");
Console.WriteLine($"Elforgatva fekvő: {(rotated.IsLandscape() ? "igen" : "nem")}");

class Picture
{
    public int Width { get; }
    public int Height { get; }

    public Picture(int width, int height)
    {
        Width = width;
        Height = height;
    }

    public int FrameLength()
    {
        return Width + Height;
    }

    public bool IsLandscape()
    {
        return Width > Height;
    }
}
```

Zárójel nélkül csak a szélesség szorzódott kettővel. A helyes képlet: `2 * (Width + Height)`.
```csharp
Console.Write("Szélesség (cm): ");
int width = int.Parse(Console.ReadLine());
Console.Write("Magasság (cm): ");
int height = int.Parse(Console.ReadLine());

Picture picture = new(width, height);
Picture rotated = new(height, width);
Console.WriteLine($"Keretléc: {picture.FrameLength()} cm");
Console.WriteLine($"Fekvő: {(picture.IsLandscape() ? "igen" : "nem")}");
Console.WriteLine($"Elforgatva fekvő: {(rotated.IsLandscape() ? "igen" : "nem")}");

class Picture
{
    public int Width { get; }
    public int Height { get; }

    public Picture(int width, int height)
    {
        Width = width;
        Height = height;
    }

    public int FrameLength()
    {
        return 2 * Width + Height;
    }

    public bool IsLandscape()
    {
        return Width > Height;
    }
}
```

A négyzet alakú kép nem fekvő: ott a szélesség és a magasság egyforma. A feltételben `>` kell, nem `>=`.
```csharp
Console.Write("Szélesség (cm): ");
int width = int.Parse(Console.ReadLine());
Console.Write("Magasság (cm): ");
int height = int.Parse(Console.ReadLine());

Picture picture = new(width, height);
Picture rotated = new(height, width);
Console.WriteLine($"Keretléc: {picture.FrameLength()} cm");
Console.WriteLine($"Fekvő: {(picture.IsLandscape() ? "igen" : "nem")}");
Console.WriteLine($"Elforgatva fekvő: {(rotated.IsLandscape() ? "igen" : "nem")}");

class Picture
{
    public int Width { get; }
    public int Height { get; }

    public Picture(int width, int height)
    {
        Width = width;
        Height = height;
    }

    public int FrameLength()
    {
        return 2 * (Width + Height);
    }

    public bool IsLandscape()
    {
        return Width >= Height;
    }
}
```

## Megjegyzés
A `picture` és a `rotated` ugyanabból az osztályból készült, mégis más választ ad: mindegyik a saját adataival számol.
