/// <reference types='@dcloudio/types' />
import 'vue'

declare module '@vue/runtime-core' {
  type Hooks = App.AppInstance & Page.PageInstance;

  interface ComponentCustomOptions extends Hooks {

  }
}

declare namespace UniApp {
  interface RequestTask {
    onChunkReceived(callback: (res: {
      data: ArrayBuffer
      statusCode: number
    }) => void): void
  }
}
