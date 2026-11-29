---
title: yabai - macOS 用のタイル型ウィンドウマネージャを使っています (w/skhd, BetterTouchTool)
description: |
    i3wm を過去に使って感動し、macOS でも同じ体験を求めて、yabai を使っています。
    その体験の様子や便利なショトカなどのノウハウをご紹介します!
context: |
    **MacBook Air M1 2020** を使っています! (もう 6 年以上経っちゃいますが、まだまだ私の中では現役です)

    キーボードは US 配列（ビルトイン or Lily58) を使っています。マウスは M575 です!
    また、**System Integrity Protection は切らずに使うことができる内容を喋ります!**
pubDate: "2026-11-29T00:00:00+09:00[Asia/Tokyo]"
type: "howto"
aiUsage: "organic"
tags: ["macos"]
---

フライさんです!

この度、**Chirp** というマイクロブログ用のサイトを Astro で作ってみました。
これまで持っていたアウトプットの場は、本腰据えてアウトプットをする場所というロールがなんとなくついていました。
ですがまあ、、、広いインターネットの一角に、そうではない場があっても良いだろうということで、
それを周知の上で、**本腰据えずにアウトプットする場所**を設けてみることにしました。

記念すべき第一記事として、yabai について紹介してみようと思います。

<aside class="note">

  このサイトでは、あまり検証を網羅的にせず、私が知ったことや思っていることを軽く共有することを目的としています。

  ご自身の環境とは異なる部分があるかとも思いますが、LLM とかと協力してご自身での補完もよろしくお願いします、、！

</aside>


## 記事の内容

- yabai と skhd について
- タイル型 WM についての導入
- 私が常用しているキーバインド
- よく起こる問題と解決方法

# yabai (と、skhd)

**通常 yabai を使う時は 2 つのソフトウェアを併用するので、一緒に両方紹介させてください!**

まず、macOS 上のウィンドウをタイリングするためのユーティリティが **yabai** です:

https://github.com/asmvik/yabai

ところが、**yabai 自身はショートカットを受け取らず、コマンドラインを用いて操作を受け取ります**。
ここで、**ショートカットを受け取ってコマンドを実行する skhd** というものも一緒に使います:

https://github.com/asmvik/skhd

<aside class="note">

  私は置換はしていないのですが、別の方によって作られた後続の skhd 実装もあるみたいです。
  オリジナル skhd 作者の方も認知されているようです:

  https://github.com/jackielii/skhd.zig

</aside>

つまり、**skhd でキーボードショートカットを受けて、yabai でタイリングする**という構成です!

コアロジックとインターフェースが疎結合になってていいですね。

<aside class="note">

  **テキストファイルでの設定管理が必要です** (`yabairc`, `skhdrc`)。（逆にいうと Dotfiles 管理ができるわけですね! 🙌）

  Homebrew でインストール時にメッセージが出てくると思いますが、サンプル設定ファイルが配布されているので、
  それを忘れずにコピーしてください!

</aside>

<aside class="note">

### System Integrity Protection について

yabai の機能を完全に使うためには、"System Integrity Protection" を無効にする必要があります。
Wiki を見ると、こういう機能が SIP ありだと使えないようです:

- **操作スペースのフォーカス**
- 操作スペースの作成/削除/入れ替え
- ウィンドウの半透明化や、影の非表示
- アニメーション
- (などなど)

しかし、**タイリングそのものは、SIP ありでも可能です**! また、後述しますが **BetterTouchTool に操作スペースのフォーカスを任せることで、yabai でできない範囲のことを補完できます**!

ただし、これは BetterTouchTool 等の他のツールでもそうですが**アクセシビリティの設定**（今の macOS では「デバイスの制御とデータへのアクセス」でしょうか?) は必要です。

</aside>


# タイル型ウィンドウマネージャのいいところ

## タイル型 WM いろは

ウィンドウが勝手に整理されるのがいいところに思います。

私はビジュアルで理解するのが好きなので、図を用意してみました。
アプリケーションが起動する、と言ったケースで、新しいウィンドウが追加される様子を図に示しています。

![従来のウィンドウマネージャが新しいウィンドウを配置する時のイメージ図です!
もともと 1 つウィンドウがあるとして、そこに新しいウィンドウが追加されると、元のウィンドウに覆い被さる形で新しいウィンドウが表示されます。
必要であれば、自分でそのウィンドウを動かして好み通りに配置する作業があるかと思います。](./_assets/11-22-stacking-wm.png)

従来のウィンドウマネージャだと、新しいウィンドウが出てきた時に、ウィンドウマネージャが気ままな場所にウィンドウを出してきます。
まあこれで良い時もあるのですが、たとえばターミナルとウィンドウなど、並行してみたいものを出す時、後ろが隠れて、両者をドラッグして良い感じに配置するステップがあるかもしれません。

ここで、タイル型ウィンドウマネージャの挙動をみてみます:

![タイル型ウィンドウマネージャが新しいウィンドウを配置する時のイメージ図です!
基本的にウィンドウは画面の全体を埋める形で配置されます。
新しいウィンドウが出てくると、元のウィンドウは左半分、新しいウィンドウが空いたところに表示される形になります! つまり、タイル型ウィンドウマネージャを使うと、ウィンドウ同士を重ならないように自動で配置してもらえるようになります。
全てのウィンドウが常にタイリング表示されるわけではなく、必要に応じてウィンドウをグリッド解除し、
そのウィンドウだけ「浮かせる」こともできます!](./_assets/11-22-tiling-wm.png)

自分でウィンドウを配置することなく、良い感じに表示されます!
ウィンドウは画面全体を埋める形で表示されます。新しいウィンドウが追加された時は、その領域を二分する形でレイアウトされます。

ところで、タイル配置されているウィンドウは**浮かせる (float させる) こともでき**、一時的に使うようなウィンドウや、ずっと出しておきたい小さいウィンドウなどはタイルから逃すこともできます。これはキーボードショートカットで浮かせることもできますが、**ルールを設定して、特定の条件を満たすウィンドウ（タイトル等）は自動で浮かせることもできます**!

## 実践的な動き

### 3 つ以降

もう少し詳しい話をします - 3 つ目、4 つ目のウィンドウは、すでに分割されている領域のいずれかをさらに細分化して配置されます。
これはマウスでドラッグ/ドロップして配置換えすることができます!

![
タイル型ウィンドウマネージャが、3 枚目のウィンドウをグリッドに追加する時のイメージ図です。
最初、2 枚のウィンドウが左右半分に配置されているとします。
ここに新しいウィンドウを追加すると、左右どちらかのウィンドウ領域が、
今度は縦方向に 2 分割される格好になり、できたスペースに配置されます。
なお、ウィンドウは従来のウィンドウマネージャと同じく、
ドラッグ&ドロップで、グリッド内の好きな場所に配置することができます!
](./_assets/11-22-tiling-third-window.png)

### 複数の操作スペース

ウィンドウが追加されていくに連れて、どんどん領域が細分化されていくことになります。
つまり、ウィンドウをたくさん起動していると**ウィンドウがどんどん細かくなって行きます**。

これに対してはどう対処するのでしょうか? ウィンドウを最小化して運用するわけではありません……!

<div height="200">

![
一つのグリッドに多くのウィンドウが追加されている時のイメージ図です。
ウィンドウはどんどん領域を細分化して追加していくので、数が多くなるにつれてどんどんウィンドウのサイズは小さくなっていきます
](./_assets/11-22-too-many-windows.png)

</div>

macOS には**操作スペース**という、**個別のデスクトップ領域を複数作ることができる機能が備わっています**!
これを使うと、**複数のタイルを持つことができ**、ウィンドウをそれぞれのデスクトップ/タイルで管理することができるようになります!
ちなみに、i3wm も同じ感じです。

![
複数の操作スペースにウィンドウを分散させたイメージ図です!
1 つ目の操作スペースには 2 枚のウィンドウが横並びで表示されています。
2 つ目の操作スペースには 1 枚のウィンドウが、大きく画面まるごと使って表示されています。
3 つ目の操作スペースには 2 枚のウィンドウが縦並びで表示されています!（ウィンドウの並び方はマウスドラッグ等で制御することができます）
1 つのスペース・またはグリッドに 5 枚ウィンドウを配置すると、通常であればウィンドウは小さくなってしまいますが、操作スペースを分散させることで、一つ一つのウィンドウを大きく使うことができます!
](./_assets/11-22-spaces-overview.png)

デスクトップの間は簡単に行き来できるようにカスタマイズすることができます。

これによって、**開発環境とプレビューの両方を、全画面表示しながらスムーズに行き来**できるようになります!
こうすると、キー一つ押すだけで、トライアンドエラーの様子をぱぱっと見ることができるようになります。便利ですね!

キーバインドでできるようにするのがイメージしやすいですが、BetterTouchTool など使うと、後述するように**修飾キーとマウス左/右クリック**、とかも設定できます! 便利。

![
ターミナルを表示している操作スペースと Web ブラウザを表示している操作スペースを、
キーバインドで行き来している様子です!
](./_assets/11-22-switch-spaces.png)

# 我流 yabai + skhd + BetterTouchTool 設定

## TL;DR

サンプルの設定ファイルに加えて、私はこのように設定をしています:

```sh
# ~/.config/skhd/skhdrc
alt - f : yabai -m window --toggle zoom-fullscreen
shift + alt - space : yabai -m window --toggle float && yabai -m window --grid 4:4:1:1:2:2
cmd - h : false
```

<details>
<summary>（免責あり）BetterTouchTool の設定</summary>

<aside class="note">

**BetterTouchTool v6.1139** ビルド 2026111209 で動作確認している JSON です。

**アクション等が整数管理なので、もしかしたら別バージョンでは別アクションにマッピングされているかもしれません。**
JSON をそのまま使う場合は十分に気をつけてください!

</aside>

```json
[
  {
    "BTTTriggerType" : 1000,
    "BTTTriggerClass" : "BTTTriggerTypeNormalMouse",
    "BTTRequiredModifierKeys" : 1310720,
    "BTTOrder" : 0,
    "BTTActionsToExecute" : [
      {
        "BTTIsPureAction" : true,
        "BTTPredefinedActionType" : 527,
        "BTTOrder" : 3
      },
      {
        "BTTIsPureAction" : true,
        "BTTPredefinedActionType" : 254,
        "BTTAdditionalActionData" : {
          "BTTActionHUDBlur" : true,
          "BTTActionHUDBackground" : "rgba(0.000000,0.000000,0.000000, 0.000000)",
          "BTTActionHUDDuration" : 0.1,
          "BTTActionHUDWidth" : 130,
          "BTTActionHUDAttributedTitle" : "{\\rtf1\\ansi\\ansicpg932\\cocoartf2821\n\\cocoatextscaling0\\cocoaplatform0{\\fonttbl\\f0\\fswiss\\fcharset0 Helvetica-Bold;}\n{\\colortbl;\\red255\\green255\\blue255;\\red0\\green0\\blue0;}\n{\\*\\expandedcolortbl;;\\cssrgb\\c0\\c0\\c0\\c84706\\cname labelColor;}\n\\pard\\tx560\\tx1120\\tx1680\\tx2240\\tx2800\\tx3360\\tx3920\\tx4480\\tx5040\\tx5600\\tx6160\\tx6720\\pardirnatural\\qc\\partightenfactor0\n\n\\f0\\b\\fs80 \\cf2 \\uc0\\u8592 }",
          "BTTActionHUDHeight" : 130
        },
        "BTTOrder" : 4
      }
    ],
    "BTTTriggerConfig" : {
      "BTTHUDText" : "←"
    }
  },
  {
    "BTTTriggerType" : 1001,
    "BTTTriggerClass" : "BTTTriggerTypeNormalMouse",
    "BTTRequiredModifierKeys" : 1310720,
    "BTTOrder" : 1,
    "BTTActionsToExecute" : [
      {
        "BTTIsPureAction" : true,
        "BTTPredefinedActionType" : 528,
        "BTTOrder" : 0
      },
      {
        "BTTIsPureAction" : true,
        "BTTPredefinedActionType" : 254,
        "BTTAdditionalActionData" : {
          "BTTActionHUDBlur" : true,
          "BTTActionHUDBackground" : "rgba(0.000000,0.000000,0.000000, 0.000000)",
          "BTTActionHUDDuration" : 0.1,
          "BTTActionHUDWidth" : 130,
          "BTTActionHUDAttributedTitle" : "{\\rtf1\\ansi\\ansicpg932\\cocoartf2821\n\\cocoatextscaling0\\cocoaplatform0{\\fonttbl\\f0\\fswiss\\fcharset0 Helvetica-Bold;}\n{\\colortbl;\\red255\\green255\\blue255;\\red0\\green0\\blue0;}\n{\\*\\expandedcolortbl;;\\cssrgb\\c0\\c0\\c0\\c84706\\cname labelColor;}\n\\pard\\tx560\\tx1120\\tx1680\\tx2240\\tx2800\\tx3360\\tx3920\\tx4480\\tx5040\\tx5600\\tx6160\\tx6720\\pardirnatural\\qc\\partightenfactor0\n\n\\f0\\b\\fs80 \\cf2 \\uc0\\u8594 }",
          "BTTActionHUDHeight" : 130
        },
        "BTTOrder" : 1
      }
    ],
    "BTTTriggerConfig" : {
      "BTTHUDText" : "→"
    }
  },
  {
    "BTTTriggerType" : 1002,
    "BTTTriggerClass" : "BTTTriggerTypeNormalMouse",
    "BTTRequiredModifierKeys" : 1310720,
    "BTTOrder" : 2,
    "BTTActionsToExecute" : [
      {
        "BTTIsPureAction" : true,
        "BTTPredefinedActionType" : 204,
        "BTTGenericActionConfig2" : "0",
        "BTTGenericActionConfig" : "1000",
        "BTTOrder" : 0
      },
      {
        "BTTIsPureAction" : true,
        "BTTPredefinedActionType" : 264,
        "BTTShortcutToSend" : "58,56,49",
        "BTTOrder" : 1
      },
      {
        "BTTIsPureAction" : true,
        "BTTPredefinedActionType" : 254,
        "BTTAdditionalActionData" : {
          "BTTActionHUDBlur" : true,
          "BTTActionHUDBackground" : "rgba(0.000000,0.000000,0.000000, 0.000000)",
          "BTTActionHUDDuration" : 0.1,
          "BTTIconConfigImageWidth" : 100,
          "BTTActionHUDWidth" : 130,
          "BTTActionHUDAttributedTitle" : "{\\rtf1\\ansi\\ansicpg932\\cocoartf2821\n\\cocoatextscaling0\\cocoaplatform0{\\fonttbl\\f0\\fswiss\\fcharset0 Helvetica-Bold;}\n{\\colortbl;\\red255\\green255\\blue255;\\red0\\green0\\blue0;}\n{\\*\\expandedcolortbl;;\\cssrgb\\c0\\c0\\c0\\c84706\\cname labelColor;}\n\\pard\\tx560\\tx1120\\tx1680\\tx2240\\tx2800\\tx3360\\tx3920\\tx4480\\tx5040\\tx5600\\tx6160\\tx6720\\pardirnatural\\qc\\partightenfactor0\n\n\\f0\\b\\fs80 \\cf2 \\uc0\\u65290 }",
          "BTTActionHUDHeight" : 130
        },
        "BTTOrder" : 2
      }
    ]
  }
]
```

</details>

## macOS の設定

こんなことを事前にやっておきます。一度やれば OK です:

### ディスプレイごとに操作スペースを分ける設定をする

**システム設定** → **デスクトップと Dock** → **ディスプレイごとに固有の操作スペース** を有効にします。

yabai 側で必須とされている設定です。設定内容的に確かにやったほうがよさそうです。

![先に述べた設定項目への行き方を図で示しています!](./_assets/11-22-settings-spaces-per-display.png)

### 操作スペースを 10 個召喚する

Mission Control から、プラスボタンをぽちぽちして 10 個操作スペースを準備しておきます。

信じられませんか? もっと良い方法があるのかもしれませんが、必要に応じて増減させるのも負担なので、私はそうやっています!:

![本当に操作スペースを 10 個設けているスクリーンショットです! 10 個あるうちの 7 個は空っぽです。](./_assets/11-22-mission-control-10-spaces.png)

一回やれば再起動後も、、、たしかそのまんまなので、一度やってしまえば楽です。

### Mission Control をホットコーナーで出せるようにする

macOS のホットコーナー機能を使うと、**マウスカーソルを角にぶつけると何らか操作ができるようになります**。

スクリーンセーバー始めたり PC ロックしたり、通知センター出したりできて便利なのですが、後述の通り、Mission Control を頻用しているので、左上にマウスカーソルをぶつけることで Mission Control を出せるようにしています!

**システム設定** → **デスクトップ** → 一番下までスクロールする → **ホットコーナー...** → 左上で **Mission Control** を指定 → 完了…… で設定できます! [^weird-hot-corner-keybind]

[^weird-hot-corner-keybind]: 本当に知らなかったのですが、ホットコーナーの設定画面で修飾キーを押すと、修飾キーを含めた操作が設定できることに、この記事を書いている最中に気づきました。一体これは、、、?

![ホットコーナーの設定 UI のスクリーンショットです。](./_assets/11-22-settings-hot-corner.png)

## ツールの設定

### BetterTouchTool

`⌃⌘` を押しながらマウス操作をすると、yabai の操作をできるようにしています。

| 設定内容 | すること |
| -------- | -------- |
| ⌃⌘+左クリック | **左の操作スペースに移動（アニメーションなし）**<br>タイリング空間間の移動です。謎の技術[^insanely-fast-gesture]によって、yabai ではできない、デスクトップ間の移動が BTT ではできます。隣接デスクトップだけですが。 |
| ⌃⌘+右クリック | **右の操作スペースに移動（アニメーションなし）**<br>上記の反対です。 |
| ⌃⌘+中クリック | `⇧⌥space` 送信 = **float 切り替え**<br>マウス操作をしながらタイルにはめたり抜いたりできます。 |
| ⌘1-0 | **デスクトップ 1 〜 10 に移動**<br>たくさんの設定が必要です - がんばってください! |

[^insanely-fast-gesture]: これなのですが、挙動を見ている感じ、**めちゃくちゃ素早くトラックパッドをスワイプするジェスチャー**を再現している気がします。アニメーションが*ない*わけではなくて、鬼の速度で完了することで、実質的に瞬間的にスペースを切り替えているようです

### skhd の設定

#### マウス操作

| 設定内容 | すること |
| -------- | -------- |
| ⌥F (`alt - f`) | **"最大化"**<br>ウィンドウをタイリングしている時に、そのウィンドウを、グリッドいっぱいに表示します。 |
| ⇧⌥Space<br>(`shift + alt - space`) | **float 切り替え**<br>ウィンドウをタイルから浮かせて独立させます。また、浮いているウィンドウをタイルに引き戻します。 |
| ⌘H<br>(`cmd - h`) | ~~macOS 標準の「非表示」/ "Hide"~~ → **noop**<br>既定ショトカのこれを踏んでしまうと、そのアプリのウィンドウが非表示になってしまいます。ショトカの単純さと破壊力が比例していなくて危険なので、これは無効化しています。 |

#### キーボード操作

| 設定内容 | すること |
| -------- | -------- |
| `⌃⌘H` / `⌃⌘L` | **左/右の操作スペースに移動**<br>キーボードだけで操作スペースの切り替えが可能になります。`H` / `L` を連打すればぱぱっと遠くのウィンドウへの移動も楽ちん。便利! |

<aside class="note">

  **ターミナルとブラウザを隣の操作スペースに置いて、⌃⌘+左右クリック・`⌃⌘H/L`で行ったりきたり**しているのが私の日常です。

  左手でショートカットキー、右手でマウス、というようなキーバインド (?) になっているので、キーボードとマウスの間の手の入れ替えがありえないほどスムーズになります。病みつきになります

</aside>

### ショートカットではカバーしていない操作

おそらくショートカットで設定した方がいいというか、絶対にできるのですが、怠惰と現状維持感で温かみのある運用をしている部分です。

ここら辺の設定は、yabai に限らずタイル型 WM の設定には必出というくらいコモンな設定なのですが、、私は使っていません。

| すること | 運用 |
| -------- | ---- |
| ウィンドウの操作スペース間移動 | Mission Control を出して、ウィンドウをドラッグしています[^mission-control-animation] |
| ウィンドウの操作スペース内移動 | ウィンドウをドラッグしています |
| リサイズ | 枠をドラッグしています |

[^mission-control-animation]: macOS 27.1 にアップグレードしたからという記憶がありますが、そこから、ウィンドウ移動のアニメーションが完了する前に Mission Control を退出してしまうと、ウィンドウが移動前の操作スペースに残留する（つまり、移動がキャンセルされる）という挙動になっているみたいです。ぱっぱと動かしたい私にとってはかなり痛手、、、

## トラブルシューティング

### ウィンドウ移動後などに、謎の空間が残る

ウィンドウを消したり移動した時に、たまーに、もうウィンドウはないのにその領域だけ確保されてしまって、タイル上にでかい空白が残ることがあります。

このような時は、以下のコマンドで yabai をリセットすることにより、再度タイリングさせ直すことができます。

```bash
yabai --restart-service
```

Raycast 等、楽々操作で何かしらできるようにするツールを使っている人は、このコマンドも発火できるようにしておくと、yabai の挙動が微妙になった時にすぐに状態をリセットできるので快適です。

<aside>
  ウィンドウの配置がリセットされそうですが、既存のウィンドウの位置関係がある程度尊重されてタイル配置されるようなので、リセット前後でウィンドウの配置が変わるのはレアです。
</aside>

### （更新前後で）キーバインドに yabai が反応しない

`brew upgrade` 等した場合、バイナリの実体が変わったかもしれません。

システム設定の中のセキュリティメニューから、yabai/skhd のエントリでチェックがついていないものがないか確認してください。
また、ログイン時に起動する設定が正しく反映されていないかもしれません。

### BetterTouchTool や skhd が反応しない

macOS の Secure Input が有効になったまま戻ってこなくなっているかもしれません。

<aside class="note">

  Secure Input は、パスワードフィールドなどにフォーカスが当たっている時に、他のアプリケーションがその内容を盗み見れないよう、監視権限が振られていても入力を見えなくする、macOS の機能です。

  Secure Input の性質上、これが有効になっているとショートカットキーなどは反応しなくなります。一方で、入力が完了していたりフォーカスが外れているにも関わらず Secure Input がかかったままになっていることがあります。

</aside>

こういうことを試してみてください:

- つい先ほどまでパスワードを入力していませんでしたか?
  - そのフィールド/ウィンドウにフォーカスを当てて、外してみます
  - そのウィンドウを終了してみます
- Secure Input を設定していそうなプロセスを特定し、終了してみます
  - BetterTouchTool を使っている場合は、メニューバー上のアイコンをクリックすると、どのプロセスが Secure Input を当てているかがみられます
  - BTT を使っていない場合でも、ターミナルで調べられます。AI に聞いてみて!: [↗︎ ChatGPT](https://chatgpt.com/?q=Tell+me+how+to+know+what+process+is+using+secure+input+in+macOS,+in+user's+preferred+language.) / [↗︎ Claude](https://claude.ai/?q=Tell+me+how+to+know+what+process+is+using+secure+input+in+macOS,+in+user's+preferred+language.)

