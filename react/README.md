# CopilotKit React 示例

页面左侧是工作区，右侧是聊天面板。[main.tsx](./src/main.tsx) 通过 `CopilotKitProvider` 连接后端，并用 `<CopilotChat chatView={ChatView} />` 将聊天界面交给 [ChatView.tsx](./src/components/ChatView/ChatView.tsx) 渲染。

## 源码目录

```text
src/
├── main.tsx                         应用入口、会话配置和附件开关
├── style.css                        页面布局和左右面板样式
└── components/
    └── ChatView/
        ├── ChatView.tsx             组织滚动区和输入区，接收文件拖放事件
        ├── ChatView.css             聊天布局、附件队列和拖拽遮罩样式
        ├── AttachmentQueue.tsx      展示和移除待发送的附件
        ├── DropOverlay.tsx          拖入文件时显示提示
        ├── ScrollView/
        │   ├── ScrollView.tsx       保留原生滚动内容，配置边缘渐隐和回到底部按钮
        │   ├── ScrollView.css       滚动区、消息、建议和回到底部按钮样式
        │   ├── MessageView.tsx      渲染消息，配置用户和助手消息样式
        │   ├── SuggestionView.tsx   渲染建议，传递加载状态和选择事件
        │   └── useHistoryScroll.ts  加载历史消息时定位到底部
        └── Input/
            ├── Input.tsx            组合原生插槽，切换文本、录音和转写状态
            ├── Input.css            输入区布局、背景和圆角
            └── Toolbar/
                ├── Toolbar.tsx      组合附件、语音和发送按钮
                └── Toolbar.css      工具栏左右分组和按钮间距
```

## 聊天组件层级

下图省略了布局用的 `div`。大写开头的是组件名，小写开头的是 CopilotKit 原生插槽名。插槽由所属组件配置，无需为每个按钮单独创建文件。

```text
CopilotChat
└── ChatView (chatView) → CopilotChatView
    ├── ScrollView (scrollView) → CopilotChatView.ScrollView
    │   ├── CopilotChatView.ConnectingIndicator
    │   ├── MessageView (messageView) → CopilotChatMessageView
    │   │   ├── userMessage
    │   │   ├── assistantMessage
    │   │   ├── reasoningMessage
    │   │   ├── cursor
    │   │   └── intelligenceIndicator
    │   ├── SuggestionView (suggestionView) → CopilotChatSuggestionView
    │   ├── feather
    │   └── scrollToBottomButton
    ├── AttachmentQueue → CopilotChatAttachmentQueue
    ├── Input → CopilotChatInput
    │   ├── textArea
    │   ├── audioRecorder
    │   └── Toolbar
    │       ├── addMenuButton
    │       ├── startTranscribeButton
    │       ├── sendButton
    │       ├── cancelTranscribeButton
    │       └── finishTranscribeButton
    └── DropOverlay
```

- **滚动区**由 `CopilotChatView` 组装连接提示、消息和建议，并为消息列表底部预留空间。[ChatView.tsx](./src/components/ChatView/ChatView.tsx) 将组装好的 `scrollView` 放在输入区上方。[ScrollView.tsx](./src/components/ChatView/ScrollView/ScrollView.tsx) 透传原生 `children`，保留这层布局，避免加载圆点放大时触发第二条滚动条。
- **边缘渐隐**通过原生 `feather` 插槽和 [ScrollView.css](./src/components/ChatView/ScrollView/ScrollView.css) 在消息区上下各显示 32px 的渐隐。
- **输入区**由 `ChatView` 将 [AttachmentQueue](./src/components/ChatView/AttachmentQueue.tsx) 和 [Input](./src/components/ChatView/Input/Input.tsx) 放在同一组。输入框负责添加附件，有待发送的附件时，队列显示在输入框上方。
- **拖拽遮罩**由 `ChatView` 根据 `dragOver` 控制，覆盖整个聊天区域。

## 自定义输入框

[Input.tsx](./src/components/ChatView/Input/Input.tsx) 通过 `CopilotChatInput` 的 `children` 函数排列原生插槽。发送、停止、录音和按钮禁用状态由 CopilotKit 处理。

| 想调整的部分 | 修改位置 |
| --- | --- |
| 背景、圆角和内边距 | [Input.css](./src/components/ChatView/Input/Input.css) |
| 占位文字、录音波形和转写状态 | [Input.tsx](./src/components/ChatView/Input/Input.tsx) |
| 按钮分组和录音时的按钮切换 | [Toolbar.tsx](./src/components/ChatView/Input/Toolbar/Toolbar.tsx) |
| 工具栏布局和按钮间距 | [Toolbar.css](./src/components/ChatView/Input/Toolbar/Toolbar.css) |

输入框上方的文本区默认显示两行，随内容自动增高。下方工具栏最左侧是附件按钮，最右侧是发送或停止按钮。启用语音输入时，麦克风按钮显示在发送按钮左侧。
