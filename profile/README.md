# tik-choco-lab

**MistLib — a peer-to-peer library for browsers and native apps** (npm [`@tik-choco/mistlib`](https://www.npmjs.com/package/@tik-choco/mistlib)). Send messages, share storage and stream media between peers, without a dedicated game or signaling server. Open source ([MPL-2.0](https://github.com/tik-choco-lab/mistlib/blob/develop/LICENSE)) and still in beta: pin one version on every peer.

English · [日本語](#日本語) · [简体中文](#简体中文)

## Start here: read → try → build

| Step | Open | What you get |
| --- | --- | --- |
| 1. Read | [How to build a P2P multiplayer browser game](https://tik-choco.com/en/p2p-multiplayer-game/) | Whether a serverless P2P design fits your game. Ranked matches, persistent worlds and anything that needs a fair referee are better served by a dedicated server |
| 2. Try, nothing to install | [Five-minute tutorial](https://tik-choco-lab.github.io/mistlib-examples/examples/web/tutorial/), then the [shared board game demo](https://tik-choco-lab.github.io/mistlib-examples/examples/web/game/) | Two tabs or two devices exchange a message. In the demo, up to 4 players move pieces on a shared board |
| 3. Build | Browser: the [P2P multiplayer game guide](https://tik-choco-lab.github.io/mistlib-examples/examples/web/p2p-multiplayer.html) and the Web wrapper [`@tik-choco/mistlib-web`](https://github.com/tik-choco-lab/mistlib-examples/blob/main/wrappers/web/README.md) | Your own game sends and receives state |
| | Unity: [Exchange messages between Unity and a browser](https://github.com/tik-choco-lab/mistlib-examples#exchange-messages-between-unity-and-a-browser) | A Unity app and the browser tutorial in the same room |
| | Engine directly, or native apps: [mistlib Quick start](https://github.com/tik-choco-lab/mistlib/blob/develop/README.md#quick-start) | npm, CDN and native builds of the engine |

Versions: the tutorial, demos and samples use the beta engine `0.8.0-beta.6`; the stable npm release is `0.7.3`. Peers on different versions cannot talk to each other. See [Install](https://github.com/tik-choco-lab/mistlib/blob/develop/README.md#install).

## Which repository should I use?

| You are building… | Use | Notes |
| --- | --- | --- |
| A browser app (JavaScript / TypeScript) | [**mistlib-examples**](https://github.com/tik-choco-lab/mistlib-examples) Web wrapper, or [**mistlib**](https://github.com/tik-choco-lab/mistlib) directly (`@tik-choco/mistlib` on npm) | WebAssembly build, Nostr-based discovery |
| A native or desktop app (Rust, C ABI) | [**mistlib**](https://github.com/tik-choco-lab/mistlib/releases/latest) native builds | Linux / Windows / macOS (Apple silicon) |
| A Unity 6 app | [**mistlib-unity**](https://github.com/tik-choco-lab/mistlib-unity) | Experimental UPM package (bundles engine 0.7.1). To connect with the 0.8 beta tutorial, use the Unity wrapper in mistlib-examples |
| A Python tool, or you want runnable samples | [**mistlib-examples**](https://github.com/tik-choco-lab/mistlib-examples) | Python / Web / Unity wrappers and demos |
| A browser app whose functions an AI agent can call through mistl | [**mistlib-mcp**](https://github.com/tik-choco-lab/mistlib-mcp) | TypeScript SDK for MCP tools |

Questions and bug reports: [mistlib issues](https://github.com/tik-choco-lab/mistlib/issues)

## How the projects fit together

Everything runs on the MistLib engine. Browser apps reach it through the Web wrapper or mistseed; the [MISTL](https://github.com/tik-choco/mistl) daemon embeds the native build. Repositories in [tik-choco](https://github.com/tik-choco) are listed with their owner.

| Project | Role | Depends on | Use it to | Distribution |
| --- | --- | --- | --- | --- |
| [mistlib](https://github.com/tik-choco-lab/mistlib) | P2P engine (Rust → Wasm and C ABI) | Nostr relays for discovery; WebRTC, or ICE+QUIC between native peers | Connect peers, send messages, share content-addressed storage and media | npm `@tik-choco/mistlib`, [releases](https://github.com/tik-choco-lab/mistlib/releases) |
| [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples) | Wrappers (Web, Python, Unity), the hosted tutorial and demos | mistlib (pinned engine version) | Start a browser game or app, or connect Unity to a browser | npm `@tik-choco/mistlib-web` |
| [mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity) | Experimental Unity Package Manager package | mistlib `0.7.1` (bundled) | Unity-only projects | UPM Git URL |
| [tik-choco/mistseed](https://github.com/tik-choco/mistseed) | Headless foundation for browser apps: one shared node per page, DID identity, peer proofs | `@tik-choco/mistlib-web` | Build apps that share identity and discovery with other tik-choco apps | npm `@tik-choco/mistseed` |
| [mistlib-mcp](https://github.com/tik-choco-lab/mistlib-mcp) | SDK that publishes a browser app's functions as MCP tools | A transport you pass in, usually mistseed; pairs with MISTL | Let AI agents call your browser app through MISTL | npm `@tik-choco/mistlib-mcp` |
| [tik-choco/mistl](https://github.com/tik-choco/mistl) | Daemon with CLI, dashboard and MCP gateway | mistlib (native) | Keep identity, files, tunnels and AI models available to peers; connect an MCP client to paired browser apps | [releases](https://github.com/tik-choco/mistl/releases) |
| [mistai](https://github.com/tik-choco-lab/mistai) | Shared model connections and P2P AI rooms (chat, TTS, STT) | A transport you inject; follows mistlib event codes | Share LLMs between apps and peers | npm `@tik-choco/mistai` |
| [mistvault](https://github.com/tik-choco-lab/mistvault) | Browser-encrypted distributed vault client | The `tc-escrow v1` protocol served by MISTL | Back up encrypted app data to peers | npm `@tik-choco/mistvault` |
| [mistsign](https://github.com/tik-choco-lab/mistsign) | Signatures, trust evaluation, multi-party agreements | mistseed signer types (`did:key`, Ed25519) | Sign and verify files and data in web apps | npm `@tik-choco/mistsign` |
| [protocol](https://github.com/tik-choco-lab/protocol) | Shared data contracts between apps ([site](https://tik-choco-lab.github.io/protocol/)) | — | Check storage keys and message formats before reading another app's data | Specification only |
| [mistnet](https://github.com/tik-choco-lab/mistnet) | Earlier Unity-only library (needs a signaling server) | — | Maintain existing MistNet projects only | Unity package |

Everything is pre-1.0 (0.x) and may change between releases. The current version of each npm package is whatever `npm view @tik-choco/<name> dist-tags` reports. Only the mistlib engine versions are stated on this page, because peers must match them exactly.

## For AI agents and coding assistants

Use these public files instead of scraping the pages above. Some are on `develop` until the next release, as marked.

| What you need | Where |
| --- | --- |
| A summary with install commands, the main API and the verified scope | [mistlib `llms.txt`](https://github.com/tik-choco-lab/mistlib/blob/develop/llms.txt) (`develop`), [mistlib-examples `llms.txt`](https://github.com/tik-choco-lab/mistlib-examples/blob/main/llms.txt) |
| Step-by-step instructions for coding agents ([Agent Skills](https://agentskills.io/) format) | [mistlib `skills/`](https://github.com/tik-choco-lab/mistlib/tree/develop/skills) (`develop`): `mistlib-getting-started` (pin a version, first message between two peers) and `mistlib-unity` |
| Which versions talk to each other, and what has been tested | [mistlib COMPATIBILITY.md](https://github.com/tik-choco-lab/mistlib/blob/develop/COMPATIBILITY.md) and [CONNECTIVITY.md](https://github.com/tik-choco-lab/mistlib/blob/develop/CONNECTIVITY.md) (`develop`) |
| Check a first exchange without a person clicking through the UI | `just peer-eval` in [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples/blob/develop/COMPATIBILITY.md#loopback-evaluation-first-connection-messages-and-reconnection) (`develop`): two peers (headless Chromium or native via Python) connect, exchange messages and reconnect over loopback |
| Call a browser app's functions from an MCP client | Run [`mistl mcp`](https://github.com/tik-choco/mistl/blob/main/docs/mcp.md) as a stdio MCP server. The app publishes tools with [mistlib-mcp](https://github.com/tik-choco-lab/mistlib-mcp). Pairing needs a one-time code, and the default grant is read-only |
| Operate MISTL from scripts | The [`mistl` CLI](https://github.com/tik-choco/mistl/blob/main/docs/cli.md). For machine-readable status: `mistl mcp status --json`, `mistl nostr status --json`, `mistl escrow status-json` |

Rules agents should follow: pin exact versions (never `@latest` or an unversioned CDN URL), use the same engine version on every peer, and do not report the loopback results above as real-network or Unity results.

## What has been tested

All connection measurements so far ran **on one Linux computer over loopback**: a local Nostr relay, no STUN or TURN, Chromium only. They show how the library itself behaves, not how it behaves across the internet.

| Checked (2026-12-10) | Result | Report |
| --- | --- | --- |
| Browser and native peers, published `0.7.3` and `0.8.0-beta.6` | Every first connection, message exchange, rejoin and restart succeeded (10 trials each). After a peer rejoins or restarts, its first messages arrive **8–9 s late** in all published versions | [mistlib CONNECTIVITY.md](https://github.com/tik-choco-lab/mistlib/blob/develop/CONNECTIVITY.md) |
| The same, with fixes on mistlib `develop` (not released yet) | Delivery after a rejoin or restart: 3–50 ms | same |
| Web wrapper and Python wrapper, engine `0.8.0-beta.6` | 400 / 400 first connections. Until a fixed release, rejoin with a **new node id** to avoid the 8 s delay | [mistlib-examples COMPATIBILITY.md](https://github.com/tik-choco-lab/mistlib-examples/blob/develop/COMPATIBILITY.md#loopback-evaluation-first-connection-messages-and-reconnection) |
| The engine bundled by mistlib-unity (`0.7.1`), driven from Python and Chromium | 10/10 in every case. Unity itself was not run | [mistlib-unity COMPATIBILITY.md](https://github.com/tik-choco-lab/mistlib-unity/blob/develop/COMPATIBILITY.md#isolated-connection-evaluation) |
| [MISTL](https://github.com/tik-choco/mistl) daemon (native engine only), `develop` | Reconnect after a normal restart: median 28.7 s → 0.11 s. After network off/on: 24.2 s → 0.11 s (10 trials). After a crash it still takes about 11 s | [MISTL connect-eval.md](https://github.com/tik-choco/mistl/blob/develop/docs/connect-eval.md) |

**Not tested yet:** two devices, home routers and NAT, mobile data, blocked UDP, STUN / TURN, public Nostr relays, the Unity Editor and players, Firefox / Safari / phones, Windows and macOS, more than two peers, and long sessions. MistLib ships no TURN server, so peers behind strict NATs or firewalls may fail to connect.

**Not tested with outside developers yet.** We next plan to watch a few first-time developers go from the article to the tutorial to their own first message, and to fix the existing pages where they get stuck. Results will be reported with the number of people, versions and conditions. Until then, [issues](https://github.com/tik-choco-lab/mistlib/issues) are the best way to tell us where you got stuck.

## Built with MistLib

Browser apps that share state peer-to-peer with MistLib, such as [TC Town](https://tik-choco.github.io/tc-town/), [TC Chat](https://tik-choco.github.io/tc-chat/) and [TC Storage](https://tik-choco.github.io/tc-storage/). Browse them all from [TC Home](https://tik-choco.github.io/tc-home/). The [MISTL](https://github.com/tik-choco/mistl) daemon runs on the native engine.

Research behind it: position-based peer selection ([location-sync, 2022](https://doi.org/10.57460/vconf.2022.0_101)) and a metaverse prototype ([fogverse, ICCE-Taiwan 2023](https://doi.org/10.1109/ICCE-Taiwan58799.2023.10226934)). See the History section at the end of this page.

## Earlier Unity library: MistNet

[MistNet](https://github.com/tik-choco-lab/mistnet) is our earlier Unity-only (C#) library. It needs a signaling server for the first connection. [零界オンライン Rinkai Online](https://tik-choco.github.io/tc-website/) is a game built with it. For new projects, use MistLib — it runs in browsers, native apps and Unity, and finds peers through Nostr relays. Keep MistNet only for existing MistNet projects.

## 日本語

**MistLib — ブラウザとネイティブアプリ向けの P2P ライブラリ**（npm [`@tik-choco/mistlib`](https://www.npmjs.com/package/@tik-choco/mistlib)）です。専用のゲームサーバーやシグナリングサーバーなしで、メッセージ、共有ストレージ、音声・映像をやり取りできます。オープンソース（MPL-2.0）のベータ版です。すべてのピアで同じ版に固定してください。

### 読む → 試す → 作る

1. **読む**: [ブラウザで P2P マルチプレイゲームを作る](https://tik-choco.com/ja/p2p-multiplayer-game/) で、サーバーなしの P2P が自分のゲームに向くかを判断できます。ランク戦、永続ワールド、公平な判定が必要なものは専用サーバーが向いています。
2. **試す（インストール不要）**: [5 分チュートリアル](https://tik-choco-lab.github.io/mistlib-examples/examples/web/tutorial/)で 2 つのタブ（または 2 台の端末）の間でメッセージを送り、続けて[共有ボードのゲームデモ](https://tik-choco-lab.github.io/mistlib-examples/examples/web/game/)（最大 4 人）で駒の同期を確かめます。
3. **作る**:
   - ブラウザ: [P2P マルチプレイゲームの導入ガイド](https://tik-choco-lab.github.io/mistlib-examples/examples/web/p2p-multiplayer.html)と Web ラッパー [`@tik-choco/mistlib-web`](https://github.com/tik-choco-lab/mistlib-examples/blob/main/wrappers/web/README.ja.md)
   - Unity: [Unity とブラウザでメッセージをやり取りする](https://github.com/tik-choco-lab/mistlib-examples/blob/main/README.ja.md#unity-とブラウザでメッセージをやり取りする)
   - エンジンを直接、またはネイティブアプリ: [mistlib の「すぐ試す」](https://github.com/tik-choco-lab/mistlib/blob/develop/README.ja.md#すぐ試す)

チュートリアル、デモ、サンプルはベータ版エンジン `0.8.0-beta.6` を使います。npm の安定版は `0.7.3` です。版が違うピア同士は通信できません。

選び方：ブラウザなら mistlib-examples の Web ラッパーか [mistlib](https://github.com/tik-choco-lab/mistlib)、ネイティブアプリなら mistlib のネイティブビルド、Unity 6 なら [mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity)（試験版、エンジン 0.7.1。0.8 ベータのチュートリアルとつなぐには mistlib-examples の Unity ラッパー）、Python なら [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples) のラッパーを使います。

### 製品の関係

すべて MistLib エンジンの上で動きます。ブラウザのアプリは Web ラッパーか mistseed を通して、[MISTL](https://github.com/tik-choco/mistl) デーモンはネイティブ版を内蔵して使います。各製品の役割、依存先、用途、配布方法は英語の[製品の関係表](#how-the-projects-fit-together)にまとめています。

- **エンジンと導入**: [mistlib](https://github.com/tik-choco-lab/mistlib)（エンジン）、[mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples)（Web・Python・Unity ラッパー、チュートリアル、デモ）、[mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity)（Unity 専用の試験版）
- **アプリの土台と機能**: [mistseed](https://github.com/tik-choco/mistseed)（共有ノードと DID）、[mistai](https://github.com/tik-choco-lab/mistai)（AI モデルの共有）、[mistvault](https://github.com/tik-choco-lab/mistvault)（暗号化した分散保管）、[mistsign](https://github.com/tik-choco-lab/mistsign)（電子署名と合意）、[protocol](https://github.com/tik-choco-lab/protocol)（アプリ間のデータ契約）
- **AI エージェントとの接続**: [mistlib-mcp](https://github.com/tik-choco-lab/mistlib-mcp)（ブラウザアプリの機能を MCP ツールとして公開）と [MISTL](https://github.com/tik-choco/mistl)（CLI と MCP ゲートウェイ）

npm パッケージの現在の版は `npm view @tik-choco/<名前> dist-tags` で確かめてください。このページに書く版は、ピア間で一致が必要な mistlib エンジンの版だけです。

### AI エージェント向けの資料

- 要約（導入コマンド、主な API、検証済みの範囲）: [mistlib の `llms.txt`](https://github.com/tik-choco-lab/mistlib/blob/develop/llms.txt)（`develop`）、[mistlib-examples の `llms.txt`](https://github.com/tik-choco-lab/mistlib-examples/blob/main/llms.txt)
- コーディングエージェント向けの手順（Agent Skills）: [mistlib の `skills/`](https://github.com/tik-choco-lab/mistlib/tree/develop/skills)（`develop`）
- UI を操作しない動作確認: mistlib-examples の `just peer-eval`（`develop`）
- MCP クライアントからブラウザアプリの機能を呼ぶ: [`mistl mcp`](https://github.com/tik-choco/mistl/blob/main/docs/mcp.md)（stdio）。既定は読み取り専用で、ペアリングに 1 回限りのコードが要ります
- スクリプトから MISTL を操作する: [`mistl` CLI](https://github.com/tik-choco/mistl/blob/main/docs/cli.md)

版は必ず固定し、すべてのピアで同じエンジン版を使ってください。ループバックの結果を実ネットワークや Unity での結果として扱わないでください。

### 確認済みの範囲

接続の計測は、ここまで **すべて 1 台の Linux PC 内のループバック**で行いました（ローカルの Nostr リレー、STUN・TURN なし、ブラウザは Chromium のみ）。ライブラリ自体の振る舞いを示すもので、インターネット越しの結果ではありません。（2026-12-10）

- ブラウザとネイティブのピア、公開版 `0.7.3` と `0.8.0-beta.6`：初回接続、送受信、再参加、再起動はすべて成功（各 10 試行）。ただし公開版では、再参加・再起動の直後のメッセージが **8〜9 秒遅れて** 届きます。mistlib の `develop` の未リリースの修正で 3〜50 ms になりました（[CONNECTIVITY.md](https://github.com/tik-choco-lab/mistlib/blob/develop/CONNECTIVITY.md)）。修正版が出るまでは、再参加のたびに**新しいノード ID**を使ってください（[mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples/blob/develop/COMPATIBILITY.md#loopback-evaluation-first-connection-messages-and-reconnection)）。
- mistlib-unity が同梱するエンジン `0.7.1` を Python と Chromium から実行：全ケース 10/10。Unity 自体は実行していません（[mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity/blob/develop/COMPATIBILITY.md#isolated-connection-evaluation)）。
- [MISTL](https://github.com/tik-choco/mistl) デーモン（ネイティブエンジンのみ、`develop`）：通常の再起動後の再接続は中央値 28.7 秒 → 0.11 秒、ネットワーク OFF/ON 後は 24.2 秒 → 0.11 秒（10 試行）。強制終了後はまだ約 11 秒かかります（[connect-eval.md](https://github.com/tik-choco/mistl/blob/develop/docs/connect-eval.md)）。

**未評価**：2 台の端末、家庭のルーターと NAT、モバイル回線、UDP の遮断、STUN・TURN、公開 Nostr リレー、Unity Editor とプレイヤー、Firefox・Safari・スマートフォン、Windows と macOS、3 人以上、長時間の接続。MistLib は TURN サーバーを提供しないため、厳しい NAT やファイアウォールの内側では接続できないことがあります。

**外部の開発者による検証もまだです。** 次に、初めての開発者が記事からチュートリアル、自分のゲームでの最初の通信へ進む様子を少人数で観察し、止まった箇所を既存のページで直す予定です。結果は人数、版、条件を添えて示します。それまでは、つまずいた箇所を [issues](https://github.com/tik-choco-lab/mistlib/issues) で教えてください。

**研究の経緯**：位置にもとづく接続先の選択（[location-sync、2022](https://doi.org/10.57460/vconf.2022.0_101)）と、メタバースの試作（[fogverse、ICCE-Taiwan 2023](https://doi.org/10.1109/ICCE-Taiwan58799.2023.10226934)）を経ています。このページ末尾の「歴史」を参照してください。

**以前の Unity 向けライブラリ**：[MistNet](https://github.com/tik-choco-lab/mistnet) は Unity 専用（C#）の旧世代ライブラリで、[零界オンライン](https://tik-choco.github.io/tc-website/)はこれで作られています。新しく始める場合は MistLib を使ってください。

## 简体中文

**MistLib —— 面向浏览器和原生应用的 P2P 库**（npm [`@tik-choco/mistlib`](https://www.npmjs.com/package/@tik-choco/mistlib)）。无需专用的游戏服务器或信令服务器，即可收发消息、共享存储和传输音视频。开源（MPL-2.0），目前为测试版：所有对等节点请固定使用同一版本。

### 阅读 → 试用 → 构建

1. **阅读**：[如何制作 P2P 多人浏览器游戏](https://tik-choco.com/zh/p2p-multiplayer-game/)，判断无服务器的 P2P 是否适合你的游戏。排位赛、持久世界以及需要公平裁决的场景更适合使用专用服务器。
2. **试用（无需安装）**：在[五分钟教程](https://tik-choco-lab.github.io/mistlib-examples/examples/web/tutorial/)中，于两个标签页（或两台设备）之间发送消息；然后在[共享棋盘游戏演示](https://tik-choco-lab.github.io/mistlib-examples/examples/web/game/)（最多 4 人）中确认棋子同步。
3. **构建**：
   - 浏览器：[P2P 多人游戏接入指南](https://tik-choco-lab.github.io/mistlib-examples/examples/web/p2p-multiplayer.html)和 Web 封装 [`@tik-choco/mistlib-web`](https://github.com/tik-choco-lab/mistlib-examples/blob/main/wrappers/web/README.zh-CN.md)
   - Unity：[在 Unity 和浏览器之间收发消息](https://github.com/tik-choco-lab/mistlib-examples/blob/main/README.zh-CN.md#在-unity-和浏览器之间收发消息)
   - 直接使用引擎或原生应用：[mistlib 的“快速试用”](https://github.com/tik-choco-lab/mistlib/blob/develop/README.zh.md#快速试用)

教程、演示和示例使用测试版引擎 `0.8.0-beta.6`；npm 稳定版为 `0.7.3`。不同版本的对等节点之间无法通信。

如何选择：浏览器使用 mistlib-examples 的 Web 封装或 [mistlib](https://github.com/tik-choco-lab/mistlib)；原生应用使用 mistlib 的原生构建；Unity 6 使用 [mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity)（实验版，引擎 0.7.1；要与 0.8 测试版教程互联，请使用 mistlib-examples 中的 Unity 封装）；Python 使用 [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples) 中的封装。

### 各项目的关系

所有项目都运行在 MistLib 引擎之上。浏览器应用通过 Web 封装或 mistseed 使用它，[MISTL](https://github.com/tik-choco/mistl) 守护进程内置原生版本。各项目的作用、依赖、用途和发布方式见英文的[项目关系表](#how-the-projects-fit-together)。

- **引擎与接入**：[mistlib](https://github.com/tik-choco-lab/mistlib)（引擎）、[mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples)（Web / Python / Unity 封装、教程、演示）、[mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity)（仅限 Unity 的实验版）
- **应用基础与功能**：[mistseed](https://github.com/tik-choco/mistseed)（共享节点与 DID）、[mistai](https://github.com/tik-choco-lab/mistai)（共享 AI 模型）、[mistvault](https://github.com/tik-choco-lab/mistvault)（加密的分布式存储）、[mistsign](https://github.com/tik-choco-lab/mistsign)（电子签名与协议）、[protocol](https://github.com/tik-choco-lab/protocol)（应用之间的数据约定）
- **与 AI 智能体连接**：[mistlib-mcp](https://github.com/tik-choco-lab/mistlib-mcp)（将浏览器应用的功能发布为 MCP 工具）和 [MISTL](https://github.com/tik-choco/mistl)（CLI 与 MCP 网关）

npm 包的当前版本请用 `npm view @tik-choco/<名称> dist-tags` 确认。本页只写出各节点之间必须一致的 mistlib 引擎版本。

### 面向 AI 智能体的资料

- 摘要（安装命令、主要 API、已验证范围）：[mistlib 的 `llms.txt`](https://github.com/tik-choco-lab/mistlib/blob/develop/llms.txt)（`develop`）、[mistlib-examples 的 `llms.txt`](https://github.com/tik-choco-lab/mistlib-examples/blob/main/llms.txt)
- 面向编程智能体的步骤（Agent Skills）：[mistlib 的 `skills/`](https://github.com/tik-choco-lab/mistlib/tree/develop/skills)（`develop`）
- 不操作界面的连接检查：mistlib-examples 中的 `just peer-eval`（`develop`）
- 从 MCP 客户端调用浏览器应用的功能：[`mistl mcp`](https://github.com/tik-choco/mistl/blob/main/docs/mcp.md)（stdio）。默认只读，配对需要一次性代码
- 用脚本操作 MISTL：[`mistl` CLI](https://github.com/tik-choco/mistl/blob/main/docs/cli.md)

请固定版本，并让所有节点使用同一引擎版本。不要把回环测试的结果当作真实网络或 Unity 中的结果。

### 已验证的范围

到目前为止，所有连接测量**都在一台 Linux 电脑上通过回环（loopback）完成**（本地 Nostr 中继，无 STUN/TURN，浏览器仅 Chromium）。结果反映的是库本身的行为，而不是跨互联网的表现。（2026-12-10）

- 浏览器与原生节点，已发布的 `0.7.3` 和 `0.8.0-beta.6`：首次连接、收发消息、重新加入和重启全部成功（各 10 次）。但在已发布版本中，重新加入或重启后的最初几条消息会**延迟 8–9 秒**到达。mistlib `develop` 上尚未发布的修复将其缩短到 3–50 ms（[CONNECTIVITY.md](https://github.com/tik-choco-lab/mistlib/blob/develop/CONNECTIVITY.md)）。在修复版发布之前，每次重新加入请使用**新的节点 ID**（[mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples/blob/develop/COMPATIBILITY.md#loopback-evaluation-first-connection-messages-and-reconnection)）。
- 从 Python 和 Chromium 运行 mistlib-unity 内置的引擎 `0.7.1`：所有场景 10/10。未运行 Unity 本身（[mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity/blob/develop/COMPATIBILITY.md#isolated-connection-evaluation)）。
- [MISTL](https://github.com/tik-choco/mistl) 守护进程（仅原生引擎，`develop`）：正常重启后的重连中位数 28.7 秒 → 0.11 秒，网络断开再恢复后 24.2 秒 → 0.11 秒（10 次）。强制终止后仍需约 11 秒（[connect-eval.md](https://github.com/tik-choco/mistl/blob/develop/docs/connect-eval.md)）。

**尚未评估**：两台设备、家用路由器与 NAT、移动网络、UDP 被阻断、STUN/TURN、公共 Nostr 中继、Unity 编辑器和播放器、Firefox / Safari / 手机、Windows 和 macOS、三人以上、长时间会话。MistLib 不提供 TURN 服务器，因此在严格的 NAT 或防火墙之后可能无法连接。

**尚未由外部开发者验证。** 接下来我们计划小范围观察初次使用的开发者从文章到教程、再到在自己的游戏中完成第一次通信的过程，并在现有页面中修正他们卡住的地方。结果将附上人数、版本和条件。在此之前，欢迎在 [issues](https://github.com/tik-choco-lab/mistlib/issues) 中告诉我们你卡在了哪里。

**研究背景**：基于位置的连接对象选择（[location-sync，2022](https://doi.org/10.57460/vconf.2022.0_101)），以及元宇宙原型（[fogverse，ICCE-Taiwan 2023](https://doi.org/10.1109/ICCE-Taiwan58799.2023.10226934)）。详见本页末尾的“历史”（日文）。

**上一代 Unity 库**：[MistNet](https://github.com/tik-choco-lab/mistnet) 是仅支持 Unity（C#）的上一代库，[零界 Online](https://tik-choco.github.io/tc-website/) 就是用它制作的。新项目请使用 MistLib。

## Vision / 目指すもの / 愿景

We build the protocols a metaverse needs as open, decentralized networks, so that shared spaces do not depend on a single operator, and so that different platforms can interoperate.

メタバースに必要なプロトコルを分散型ネットワークとして確立し、単一の運営者に依存せず、異なるプラットフォーム間で相互運用できるようにすることを目指しています。

我们致力于将元宇宙所需的协议构建为开放的去中心化网络，使共享空间不依赖于单一运营者，并让不同平台之间可以互通。

<details>
<summary>Why a distributed network? / Architecture</summary>

## Why is a distributed network required?
### Centralized metaverse platforms are difficult to sustain
- Service rules can suddenly change; the service could be terminated by the organization
- High operational costs of cloud-based systems
- Business model dependency

### Toward Interoperability of Metaverse Real-Time Communication
**“Rough Consensus and Running Code”** is important and represents a history of internet standardization. 
It has been a key principle to realize interoperability. 
However, there are still few distributed network libraries which specialize in the metaverse and reach a high level of such interoperability.
To promote development, network libraries that anyone can easily use are an important option.

## Architecture

The metaverse consists of two layers:

1. Content Layer:
   - IPFS: The InterPlanetary File System (IPFS) is used for storing and sharing the content within the metaverse. It allows for distributed file storage and retrieval.

2. Realtime Layer:
   - WebRTC: Web Real-Time Communication (WebRTC) is utilized for the realtime layer of the metaverse. It enables communication and synchronization between users in the virtual environment.
   - Sync Object: Within the metaverse, objects can be synchronized in terms of their location and variables, allowing for interactions between users.

### Content Layer
![image](https://github.com/user-attachments/assets/93f811d8-f2b6-4af2-a3ce-76ff0886339f)

### MetaData
![image](https://github.com/user-attachments/assets/c8aca6b4-2e33-4cf5-b92f-d47c5045d669)

### Realtime Layer
Requirements for Real-Time Communication in the Metaverse
![image](https://github.com/user-attachments/assets/23e30b55-9839-47ba-80d9-f51a96b03218)


### WebRTC enables easier connections between different platforms
![image](https://github.com/user-attachments/assets/30c3ea8b-f949-4a01-96d1-53ed5b9c261f)


### Overlay Network and Distributed Signaling
- The message is sent directly or via other nodes
- With a decade of WebRTC, stable and reliable P2P connections are possible

![image](https://github.com/user-attachments/assets/33373ed1-01f0-44ea-a361-f0c0b6525d9e)

### Optimized using User Location in Virtual World
Exchange routing tables and user location with other nodes 

![image](https://github.com/user-attachments/assets/38252722-adfa-4156-a11f-59b05c2c3dbc)

### Secure P2P Authentication with Public Key Cryptography

- A user's public key also represents their user ID
- A message signed with a private key can be verified by the recipient using the public key, ensuring the identity of the sender

![image](https://github.com/user-attachments/assets/b51cca22-b1e0-4875-b063-38a82b97511a)

</details>

<details>
<summary>歴史 History — miniverse → fogverse → MistNet → MistLib</summary>

### 2022年 5月 miniverse
- https://github.com/tik-choco-lab/miniverse
- 大学のオープンキャンパスで使用することを想定して作成したメタバース
- クライアントサーバー型であるが、だれでもサーバーを立てて実行できることから、ある種の分散型メタバースともいえるのでは？
- ワールド内のObject等は手打ちで指定する　アバターはVRMが使用できる
### 2022年 10月 location-sync
- https://github.com/tik-choco-lab/location-sync
- ピュア型P2Pで仮想空間内のユーザー座標に基づいて、接続先を最適化するアルゴリズムの開発を行った。
- P2Pでの座標同期のシミュレーションプログラムである
- バーチャル学会で発表 https://doi.org/10.57460/vconf.2022.0_101
### 2022年 11月 decentralized-metaverse-unity
- https://github.com/tik-choco-lab/decentralized-metaverse-unity
- miniverseをベースとして分散型に改造することを目指していたたProjectだが、一から作り直した方が早いと考え、途中でfogverseとして作ることにした
### 2023年 1月 fogverse

- https://github.com/tik-choco-lab/fogverse
- WebRTCを導入し、P2Pでのリアルタイム通信を実現
  - 複雑性を下げるために、MistNetを開発
- IPFSを導入したコンテンツ管理を実現
- QRコードをスキャンしてワールドやコンテンツをやり取りできる
- IoTとも接続が可能であり、空間内から操作したりデータの取得ができる
- ICCE-Taiwan 2023で発表 https://doi.org/10.1109/ICCE-Taiwan58799.2023.10226934

![image](https://github.com/user-attachments/assets/e7f57458-69fb-4576-895e-de527c6540cb)


### 2024年 2月 MistNet
- https://github.com/tik-choco-lab/mistnet
- Network library for the Metaverse and other network applications
- Focus on real-time communication
- Operates in a peer-to-peer (p2p) manner
- fogverseにあったリアルタイム通信を分離させ、より広範囲のプロジェクトで適用可能にした。
- WebRTCを導入し、接続先最適化アルゴリズムを新たに導入している

### 2024年 6月 wuyu-protocol
- リポジトリは現在公開されていない
- fogverseにあったコンテンツ管理を分離することを当初目指していたが、後々、相互運用性を向上させることの重要性に気づき開発を中断

### 2024年 6月 mistlib（現行）
- https://github.com/tik-choco-lab/mistlib
- 相互運用性を向上させることを目的として、Unityからの脱却を行った
- サーバー不要でのリアルタイム通信とコンテンツ管理を提供する

</details>
