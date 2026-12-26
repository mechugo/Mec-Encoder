# Mec Encoder

[English](README.md) · **Português**

![Mec Encoder: converter, cortar e baixar vídeo, com o Cortador aberto](docs/screenshots/hero.png)

Ferramenta de vídeo para Windows, rápida, feita para editores de vídeos curtos: **converter, cortar e baixar** num app só.
Feito em **Rust** (Tauri 2) com **FFmpeg** e encode por **NVIDIA NVENC**. Também tem **linha de comando**, **pasta de tarefas** para scripts e **extensão para o navegador**.

**[Baixar a versão mais recente](https://github.com/mechugo/Mec-Encoder/releases/latest)** · Windows 10/11, 64-bit

[Recursos](#recursos) · [Linha de comando](#linha-de-comando) · [Automação](#automação) · [Extensão](#extensão-do-navegador) · [Privacidade](#privacidade)

## Instalar

| Arquivo | O que é |
|---|---|
| `MecEncoder_x.y.z_x64.msi` | Instalador |
| `MecEncoder_x.y.z_x64_portable.zip` | Portátil: descompacte e abra `Mec Encoder.exe` |

- O FFmpeg já vem junto.
- O app ainda não tem assinatura digital, então o Windows pode mostrar "O Windows protegeu o computador" na primeira vez. Clique em **Mais informações › Executar assim mesmo**.
- A versão portátil precisa do [WebView2](https://developer.microsoft.com/microsoft-edge/webview2/), que o Windows 11 e a maioria dos Windows 10 já têm. O instalador baixa se faltar.
- O NVENC precisa de uma placa NVIDIA. Sem ela, o app usa o processador, que é mais lento.
- A aba Baixar busca o [yt-dlp](https://github.com/yt-dlp/yt-dlp) e o [Deno](https://deno.com) no primeiro uso (cerca de 60 MB).
- Quando sai uma versão nova, aparece um botão **Atualizar** no topo. Fila, predefinições e configurações continuam.

## Recursos

**Converter**
- Deixa os vídeos do iPhone com **taxa de quadros constante** (por exemplo, 59,94 fps), mantendo bitrate e qualidade.
- Converte **HDR do iPhone (HLG) para Rec. 709** com tone mapping de verdade, automático quando o vídeo é HDR.
- **Acompanha o arquivo da câmera** quando você quer: codec (H.264 ou H.265), croma (4:2:2), bits, fps e formato (MP4 ou MOV) em Original, com áudio PCM e timecode copiados. Outros codecs, como ProRes, saem em H.265.
- Cria **proxies** a 25%, com sufixo e subpasta automáticos.
- **Áudio** (WAV, MP3, AAC, FLAC), **imagens** (JPG, PNG, WebP) e **vídeo para GIF**.
- **Fila em que cada vídeo tem a sua predefinição**, comparação lado a lado e importação do Shutter Encoder (`.enc`).
- No fim da fila, pode suspender ou desligar o PC.

**Cortar**
- Um ou vários cortes na timeline (<kbd>I</kbd>, <kbd>O</kbd>, <kbd>S</kbd>), **exatos no quadro**, separados ou juntos.
- **Exportar** salva só os cortes, sem predefinição: resolução, fps, bitrate e áudio seguem o original, reconvertido em H.264 ou H.265.
- Recorte da imagem, loop, velocidade, waveform e zoom.

**Baixar**
- **Baixar rápido** pega o link copiado e baixa na melhor qualidade.
- **Pronto para a web** por padrão (H.264 + AAC), só o áudio (WAV, M4A, MP3 ou FLAC) ou GIF.
- Qualidade, legendas, capa, só um trecho, vários links ou uma playlist.
- Login no Instagram, YouTube, X, Facebook ou TikTok para posts que pedem conta. A sessão fica no seu PC.
- Os downloads pendentes voltam quando você reabre o app.

O app vem em 10 idiomas e começa no idioma do seu sistema.

## Linha de comando

O `mec.exe` converte sem abrir o app, com as mesmas predefinições. Ele fica na pasta `bin`, ao lado do app, e **Configurações › Automação** copia o caminho.

```powershell
Set-Alias mec "C:\Program Files\Mec Encoder\bin\mec.exe"

# uma pasta inteira com a predefinição RAW
mec convert "D:\Brutos\iPhone" --preset RAW

# só um trecho
mec convert C0579.MP4 --preset RAW --trim 00:00:10-00:00:42
```

`mec help` mostra todas as opções. Há também `mec presets`, `mec probe <arquivo>` e `mec engine`, e `--json` para usar em scripts.

## Automação

**Pasta de tarefas.** Coloque um `.json` em `%APPDATA%\com.hugomec.mecencoder\jobs` e ele entra na fila e renderiza sozinho com o app aberto:

```json
{
  "files": ["D:\\Brutos\\IMG_4821.MOV", "D:\\Brutos\\Cartao B"],
  "preset": "RAW",
  "outputFolder": "D:\\Renders"
}
```

Com `"start": false`, os arquivos só entram na fila. O `README.txt` dessa pasta explica todas as opções.

**Pastas vigiadas.** Os arquivos novos que caem numa pasta escolhida são convertidos sozinhos com o app aberto. Subpastas não entram.

## Extensão do navegador

Manda o vídeo que você está vendo, ou um link copiado, para o Mec Encoder: pelo ícone, pelo botão direito ou por um botão opcional em cima dos vídeos. Dá para esconder o botão em alguns sites ou desligar a extensão por completo em outros.

- **Firefox** (140 ou mais novo): clique em **Instalar extensão** na aba Baixar e confirme no Firefox.
- **Chrome e Edge**: veja os passos no [README em inglês](README.md#browser-extension).

## Privacidade

Seus vídeos são convertidos no seu PC e não são enviados para lugar nenhum. Não há telemetria. O app só usa a internet para ler e baixar os links que você pede, abrir o login de um site quando você escolhe entrar, buscar e atualizar o baixador, procurar versões novas e achar a extensão do Firefox. Os logins ficam só no seu PC.

Baixe apenas vídeos que você tem direito de usar.

## Créditos

Inspirado no [Shutter Encoder](https://github.com/paulpacifico/shutter-encoder), de Paul Pacifico. O Mec Encoder é um app novo e não usa nenhum código dele.
Inclui o [FFmpeg](https://ffmpeg.org) (build GPL do [BtbN](https://github.com/BtbN/FFmpeg-Builds)). Fontes Inter e JetBrains Mono (SIL Open Font License). Feito por [@hugoeditor_](https://x.com/hugoeditor_).

Para compilar o projeto, veja o [README em inglês](README.md#build-from-source). As mudanças de cada versão estão no [changelog](CHANGELOG.md).
