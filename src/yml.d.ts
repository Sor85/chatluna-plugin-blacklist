// src/webui.ts 增强 @chatluna/ui-client/client 时会编译其入口，入口导入 locales/*.yml
declare module '*.yml' {
  const messages: Record<string, string>
  export default messages
}
