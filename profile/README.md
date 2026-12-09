# tik-choco-lab

**MistLib — a peer-to-peer library for browsers and native apps** (npm [`@tik-choco/mistlib`](https://www.npmjs.com/package/@tik-choco/mistlib)). Send messages, share storage and stream media between peers, without a dedicated game or signaling server.

English · [日本語](#日本語) · [简体中文](#简体中文)

## Start here

- **Website** — [tik-choco-lab.github.io/mistlib](https://tik-choco-lab.github.io/mistlib/): what MistLib does and what you can build with it.
- **Quick start** — the [mistlib README](https://github.com/tik-choco-lab/mistlib/blob/develop/README.md#quick-start): pick your path, then try the [five-minute tutorial](https://github.com/tik-choco-lab/mistlib/blob/develop/README.md#five-minute-tutorial) to send `hello` between two browser tabs.
- **Samples and wrappers** — [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples#for-developers-run-the-demos-locally): text messaging, 3D, media and board game demos, plus Python / Web / Unity wrappers.

Install: `npm install --save-exact @tik-choco/mistlib@0.7.3` (stable; the tutorial and samples pin the beta `0.8.0-beta.6`). Every peer must run the same version. See [Install](https://github.com/tik-choco-lab/mistlib/blob/develop/README.md#install).

## Which repository should I use?

| You are building… | Use | Notes |
| --- | --- | --- |
| A browser app (JavaScript / TypeScript) | [**mistlib**](https://github.com/tik-choco-lab/mistlib) (`@tik-choco/mistlib` on npm) | Start here. WebAssembly build, Nostr-based discovery |
| A native or desktop app (Rust, C ABI) | [**mistlib**](https://github.com/tik-choco-lab/mistlib/releases/latest) native builds | Linux / Windows / macOS (Apple silicon) |
| A Unity 6 app | [**mistlib-unity**](https://github.com/tik-choco-lab/mistlib-unity) | Experimental UPM package (bundles engine 0.7.1). To connect with the 0.8 beta tutorial, use the Unity wrapper in mistlib-examples |
| A Python tool, or you want runnable samples | [**mistlib-examples**](https://github.com/tik-choco-lab/mistlib-examples) | Python / Web / Unity wrappers and demos |
| A browser app whose functions an AI agent can call through mistl | [**mistlib-mcp**](https://github.com/tik-choco-lab/mistlib-mcp) | TypeScript SDK for MCP tools |

Questions and bug reports: [mistlib issues](https://github.com/tik-choco-lab/mistlib/issues)

## Built with MistLib

Browser apps that share state peer-to-peer with MistLib, such as [TC Town](https://tik-choco.github.io/tc-town/), [TC Chat](https://tik-choco.github.io/tc-chat/) and [TC Storage](https://tik-choco.github.io/tc-storage/). Browse them all from [TC Home](https://tik-choco.github.io/tc-home/).

## Earlier Unity library: MistNet

[MistNet](https://github.com/tik-choco-lab/mistnet) is our earlier Unity-only (C#) library. It needs a signaling server for the first connection. [零界オンライン Rinkai Online](https://tik-choco.github.io/tc-website/) is a game built with it. For new projects, use MistLib — it runs in browsers, native apps and Unity, and finds peers through Nostr relays. Keep MistNet only for existing MistNet projects.

## 日本語

**MistLib — ブラウザとネイティブアプリ向けの P2P ライブラリ**（npm [`@tik-choco/mistlib`](https://www.npmjs.com/package/@tik-choco/mistlib)）です。専用のゲームサーバーやシグナリングサーバーなしで、メッセージ、共有ストレージ、音声・映像をやり取りできます。

- **サイト**: [tik-choco-lab.github.io/mistlib](https://tik-choco-lab.github.io/mistlib/) で、できることと作れるものを紹介しています。
- **すぐ試す**: [mistlib の README](https://github.com/tik-choco-lab/mistlib/blob/develop/README.ja.md#すぐ試す) で入口を選び、[5 分チュートリアル](https://github.com/tik-choco-lab/mistlib/blob/develop/README.ja.md#5-分チュートリアル)で 2 つのタブ（または 2 台の端末）の間でメッセージを送ります。
- **サンプルとラッパー**: [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples/blob/main/README.ja.md) をローカルで動かすと、テキストチャット、3D、メディア、ボードゲームのデモを試せます。Python / Web / Unity のラッパーもあります。

選び方：ブラウザやネイティブアプリなら [mistlib](https://github.com/tik-choco-lab/mistlib)、Unity 6 なら [mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity)（試験版）、Python なら [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples) のラッパーを使います。

**以前の Unity 向けライブラリ**：[MistNet](https://github.com/tik-choco-lab/mistnet) は Unity 専用（C#）の旧世代ライブラリで、[零界オンライン](https://tik-choco.github.io/tc-website/)はこれで作られています。新しく始める場合は MistLib を使ってください。

## 简体中文

**MistLib —— 面向浏览器和原生应用的 P2P 库**（npm [`@tik-choco/mistlib`](https://www.npmjs.com/package/@tik-choco/mistlib)）。无需专用的游戏服务器或信令服务器，即可收发消息、共享存储和传输音视频。

- **网站**：[tik-choco-lab.github.io/mistlib](https://tik-choco-lab.github.io/mistlib/) 介绍 MistLib 的功能和可以构建的应用。
- **快速试用**：在 [mistlib 的 README](https://github.com/tik-choco-lab/mistlib/blob/develop/README.zh.md#快速试用) 中选择入口，然后按照 [五分钟教程](https://github.com/tik-choco-lab/mistlib/blob/develop/README.zh.md#五分钟教程)，在两个标签页（或两台设备）之间发送消息。
- **示例和封装**：在本地运行 [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples/blob/main/README.zh-CN.md)，体验文字聊天、3D、媒体和棋盘游戏演示；其中还包含 Python / Web / Unity 封装。

如何选择：浏览器或原生应用使用 [mistlib](https://github.com/tik-choco-lab/mistlib)；Unity 6 使用 [mistlib-unity](https://github.com/tik-choco-lab/mistlib-unity)（实验版）；Python 使用 [mistlib-examples](https://github.com/tik-choco-lab/mistlib-examples) 中的封装。

**上一代 Unity 库**：[MistNet](https://github.com/tik-choco-lab/mistnet) 是仅支持 Unity（C#）的上一代库，[零界 Online](https://tik-choco.github.io/tc-website/) 就是用它制作的。新项目请使用 MistLib。

## Vision / 目指すもの

We build the protocols a metaverse needs as open, decentralized networks, so that shared spaces do not depend on a single operator, and so that different platforms can interoperate.

メタバースに必要なプロトコルを分散型ネットワークとして確立し、単一の運営者に依存せず、異なるプラットフォーム間で相互運用できるようにすることを目指しています。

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
