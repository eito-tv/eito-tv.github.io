#:property TargetFramework=net10.0-windows
#:property UseWPF=true
#:property PublishAot=false
#:project C:/Proyectos/EITOX/repo/src/ModLoader.App/ModLoader.App.csproj
// Graba los fondos vivos de EITOX y su puerta, dibujados por el código de la propia aplicación, para la página /eitox/.
// Uso: dotnet run scripts/eitox/fondos.cs -- <carpeta de salida> [id de un fondo | puerta]     (necesita ffmpeg en el PATH)
// Deja <id>.mp4 (960x540, sin sonido, en bucle), <id>.png (una imagen fija, 480x270) y puerta.mp4.
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;
using System.Windows;
using ModLoader.App.Infrastructure.Scenes;

const int Fps = 15, DoorFps = 24;
const double Loop = 16, Start = 4;

_ = Application.ResourceAssembly;                                 // despierta WPF: sin esto no sabe dónde están sus recursos
var folder = Directory.CreateDirectory(args[0]).FullName;
var only = args.Length > 1 ? args[1] : null;
foreach (var scene in LivingScenes.All.Where(s => only is null || only == s.Id))
{
    scene.Load();
    PixelCanvas now = new(), next = new();
    Film(scene.Id, Fps, (int)(Loop * Fps), k =>
    {
        const int Melt = 12;                                      // el final se funde con lo que va antes del principio: no hay corte
        var frames = (int)(Loop * Fps);
        scene.Render(now, Start + (k / (double)Fps));
        if (k >= frames - Melt)
        {
            scene.Render(next, Start + (k / (double)Fps) - Loop);
            for (var i = 0; i < now.Pixels.Length; i++)
            {
                now.Pixels[i] = PixelCanvas.Mix(now.Pixels[i], next.Pixels[i], (k - (frames - Melt) + 1) * 256 / (Melt + 1));
            }
        }

        return now.Pixels;
    }, still: true);
    scene.Unload();
}

if (only is null or "puerta")
{
    var room = new SafeRoom();
    room.Load();
    var outside = LivingScenes.All[0];
    outside.Load();
    PixelCanvas inside = new(), street = new();
    var shot = new uint[PixelCanvas.Width * PixelCanvas.Height];
    const double Unlocks = 0.9, Swings = 1.35, Wide = 2.35;
    Film("puerta", DoorFps, (int)(2.6 * DoorFps), k =>
    {
        var t = k / (double)DoorFps;
        var swing = Math.Clamp((t - Swings) / (Wide - Swings), 0, 1);
        outside.Render(street, Start);
        room.Render(inside, t + 4, t >= Unlocks, 1 - Math.Pow(1 - swing, 3), 1 - Math.Clamp((t - Swings - 0.1) / 0.9, 0, 1), music: false);
        for (var i = 0; i < shot.Length; i++)
        {
            var over = inside.Pixels[i];
            var alpha = over >> 24;                               // menos de 255 solo en el hueco de la puerta
            shot[i] = alpha == 255 ? over : PixelCanvas.Mix(street.Pixels[i], 0xFFFFF0D0, (int)alpha);
        }

        return shot;
    }, still: true);
}

void Film(string name, int fps, int frames, Func<int, uint[]> draw, bool still)
{
    var film = Path.Combine(folder, name);
    using var ffmpeg = Process.Start(new ProcessStartInfo("ffmpeg",
        $"-y -loglevel error -f rawvideo -pix_fmt bgra -s 480x270 -r {fps} -i - -vf scale=960:540:flags=neighbor -c:v libx264 -preset veryslow -tune animation -crf 27 -maxrate 400k -bufsize 800k -pix_fmt yuv420p -movflags +faststart -an \"{film}.mp4\"")
        { RedirectStandardInput = true, UseShellExecute = false })!;
    for (var k = 0; k < frames; k++)
    {
        var bytes = MemoryMarshal.AsBytes(draw(k).AsSpan());
        ffmpeg.StandardInput.BaseStream.Write(bytes);
        if (k == 0 && still)
        {
            Still(film + ".png", bytes);
        }
    }

    ffmpeg.StandardInput.Close();
    ffmpeg.WaitForExit();
    Console.WriteLine($"{name}: {new FileInfo(film + ".mp4").Length / 1024} KB");
}

static void Still(string file, ReadOnlySpan<byte> bytes)
{
    var picture = System.Windows.Media.Imaging.BitmapSource.Create(480, 270, 96, 96, System.Windows.Media.PixelFormats.Bgr32, null, bytes.ToArray(), 480 * 4);
    var png = new System.Windows.Media.Imaging.PngBitmapEncoder();
    png.Frames.Add(System.Windows.Media.Imaging.BitmapFrame.Create(picture));
    using var to = File.Create(file);
    png.Save(to);
}
